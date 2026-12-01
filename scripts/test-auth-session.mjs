import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";
import * as zod from "zod";

async function scenario(name, initial, replies, run) {
  const jar = new Map(Object.entries(initial));
  const calls = [];
  const cache = new Map();
  const cookieStore = {
    get: (key) => (jar.has(key) ? { value: jar.get(key) } : undefined),
    set: (key, value) => jar.set(key, value),
    delete: (key) => jar.delete(key),
  };
  function load(filename) {
    filename = path.resolve(filename);
    if (cache.has(filename)) return cache.get(filename).exports;
    const loadedModule = { exports: {} };
    cache.set(filename, loadedModule);
    const code = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    const localRequire = (id) => {
      if (id === "server-only") return {};
      if (id === "next/headers") return { cookies: async () => cookieStore };
      if (id === "next/server") return { NextResponse: Response };
      if (id.startsWith("@/")) return load(`src/${id.slice(2)}.ts`);
      if (id.startsWith("."))
        return load(path.resolve(path.dirname(filename), `${id}.ts`));
      if (id === "zod") return zod;
      throw new Error(`Unexpected import ${id}`);
    };
    vm.runInNewContext(`(function(require,module,exports){${code}\n})`, {
      fetch: async (url, options) => {
        calls.push({ url, options });
        const reply = replies.shift();
        assert.ok(reply, "Unexpected backend call");
        if (reply instanceof Error) throw reply;
        return Response.json(reply.body, { status: reply.status ?? 200 });
      },
      process: { env: { API_BASE_URL: "http://backend.test" } },
      Response,
      Request,
      URL,
      console,
    })(localRequire, loadedModule, loadedModule.exports);
    return loadedModule.exports;
  }
  await run({ load, jar, calls });
  assert.equal(replies.length, 0);
  console.log(`PASS ${name}`);
}

const profile = {
  success: true,
  data: { id: 1, nickname: "test", email: null },
};
const refreshed = {
  success: true,
  data: { access_token: "new-access", token_type: "bearer", expires_in: 3600 },
};
const denied = {
  status: 401,
  body: {
    success: false,
    data: null,
    error: { code: "INVALID_TOKEN", message: "expired" },
  },
};
const cookies = {
  daru_access_token: "old-access",
  daru_refresh_token: "refresh",
  daru_user: JSON.stringify({ id: "1", name: "test" }),
};
const session = async ({ load }) =>
  (await load("src/app/api/auth/session/route.ts").GET()).json();
const publish = ({ load }) =>
  load("src/app/api/choices/_lib/backend.ts").proxyChoiceApi(
    new Request("http://localhost/api/surveys"),
    "/api/v1/surveys",
    { method: "POST", body: "{}", requiresAuth: true },
  );

(async () => {
  await scenario(
    "profile alone is not a login",
    { daru_user: cookies.daru_user },
    [],
    async (ctx) => {
      assert.equal((await session(ctx)).data.user, null);
      assert.equal(ctx.jar.size, 0);
    },
  );
  await scenario(
    "refresh-only session recovers",
    { daru_refresh_token: "refresh" },
    [{ body: refreshed }, { body: profile }],
    async (ctx) => {
      assert.equal((await session(ctx)).data.user.id, "1");
      assert.equal(ctx.jar.get("daru_access_token"), "new-access");
    },
  );
  await scenario(
    "publish retries once after expired access",
    cookies,
    [denied, { body: refreshed }, { body: { success: true } }],
    async (ctx) => {
      assert.equal((await publish(ctx)).status, 200);
      assert.equal(
        ctx.calls[2].options.headers.Authorization,
        "Bearer new-access",
      );
      assert.equal(ctx.calls[2].options.body, ctx.calls[0].options.body);
    },
  );
  await scenario(
    "invalid refresh clears session",
    cookies,
    [denied, denied],
    async (ctx) => {
      assert.equal((await publish(ctx)).status, 401);
      assert.equal(ctx.jar.size, 0);
    },
  );
  await scenario(
    "transient refresh failure preserves session",
    cookies,
    [denied, new Error("offline")],
    async (ctx) => {
      assert.equal((await publish(ctx)).status, 503);
      assert.equal(ctx.jar.get("daru_refresh_token"), "refresh");
    },
  );
  await scenario("no tokens cannot publish", {}, [], async (ctx) => {
    assert.equal((await publish(ctx)).status, 401);
  });
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
