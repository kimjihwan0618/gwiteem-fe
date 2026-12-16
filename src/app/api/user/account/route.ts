import { NextResponse } from "next/server";
import { z } from "zod";
import {
  AuthBackendError,
  authErrorResponse,
  getAuthorizationHeaders,
  requestAuthBackend,
} from "@/app/api/auth/_lib/server";
import {
  profileSchema,
  recipientSchema,
  contactSchema,
} from "@/app/(page)/type/account";

async function account(request?: Request) {
  const method = request?.method ?? "GET";
  const body = request ? await request.json().catch(() => null) : null;
  async function run(refresh: boolean) {
    const headers = await getAuthorizationHeaders(refresh);
    const path = "/api/v1/users/me";
    if (method === "POST") {
      const parsed = contactSchema.safeParse(body);
      if (!parsed.success)
        throw new AuthBackendError("연락처와 인증번호를 확인해 주세요.", 400);
      return requestAuthBackend(
        path + "/contact",
        parsed.data.code ? z.string() : z.null(),
        { headers, method, body: JSON.stringify(parsed.data) },
      );
    }
    if (method === "PATCH") {
      const parsed = z
        .object({ nickname: z.string().trim().min(1).max(50) })
        .safeParse(body);
      if (!parsed.success)
        throw new AuthBackendError("닉네임을 확인해 주세요.", 400);
      return requestAuthBackend(path, profileSchema, {
        headers,
        method,
        body: JSON.stringify(parsed.data),
      });
    }
    const [profile, recipients] = await Promise.all([
      requestAuthBackend(path, profileSchema, { headers }),
      requestAuthBackend(path + "/recipients", z.array(recipientSchema), {
        headers,
      }),
    ]);
    return { ...profile, recipients };
  }
  try {
    if (
      request &&
      !request.headers.get("content-type")?.startsWith("application/json")
    )
      return new Response(null, { status: 415 });
    const data = await run(false).catch((error) => {
      if (error instanceof AuthBackendError && error.status === 401)
        return run(true);
      throw error;
    });
    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "private, no-store" } },
    );
  } catch (error) {
    return authErrorResponse(error);
  }
}
export function GET() {
  return account();
}
export function PATCH(request: Request) {
  return account(request);
}
export function POST(request: Request) {
  return account(request);
}
