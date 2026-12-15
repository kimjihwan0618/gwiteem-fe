import { NextResponse } from "next/server";
import { z } from "zod";
import {
  authErrorResponse,
  getAuthorizationHeaders,
  requestAuthBackend,
  AuthBackendError,
} from "@/app/api/auth/_lib/server";

const schema = z.object({
  phone: z.string().regex(/^010[0-9]{8}$/),
  code: z
    .string()
    .regex(/^[0-9]{6}$/)
    .optional(),
});

async function handle(body?: z.infer<typeof schema>) {
  const suffix = body ? (body.code ? "/confirm" : "/send") : "";
  async function call(refresh: boolean) {
    return requestAuthBackend(
      "/api/v1/auth/phone" + suffix,
      z.string().nullable(),
      {
        method: body ? "POST" : "GET",
        headers: await getAuthorizationHeaders(refresh),
        body: JSON.stringify(body),
      },
    );
  }
  try {
    const data = await call(false).catch((error) => {
      if (error instanceof AuthBackendError && error.status === 401)
        return call(true);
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
export async function GET() {
  return handle();
}
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const result = schema.safeParse(await request.json().catch(() => null));
  if (!result.success)
    return NextResponse.json(
      { success: false, message: "번호를 확인해 주세요." },
      { status: 400 },
    );
  return handle(result.data);
}
