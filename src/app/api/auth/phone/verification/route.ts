import { NextResponse } from "next/server";
import { z } from "zod";
import {
  authErrorResponse,
  requestAuthBackend,
} from "@/app/api/auth/_lib/server";
const schema = z.object({
  purpose: z.enum(["register", "reset"]),
  phone: z.string().regex(/^010[0-9]{8}$/),
  code: z
    .string()
    .regex(/^[0-9]{6}$/)
    .optional(),
});
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const body = schema.safeParse(await request.json().catch(() => null));
  if (!body.success)
    return NextResponse.json(
      { success: false, message: "번호를 확인해 주세요." },
      { status: 400 },
    );
  try {
    const data = await requestAuthBackend(
      "/api/v1/auth/phone/verification",
      body.data.code ? z.string() : z.null(),
      { method: "POST", body: JSON.stringify(body.data) },
    );
    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return authErrorResponse(error);
  }
}
