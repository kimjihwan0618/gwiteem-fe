import { NextResponse } from "next/server";
import {
  AuthBackendError,
  authErrorResponse,
  getAuthorizationHeaders,
  getStoredAuth,
} from "@/app/api/auth/_lib/server";

type Context = { params: Promise<{ path?: string[] }> };
async function proxy(request: Request, { params }: Context) {
  const path = (await params).path?.join("/") ?? "";
  if (
    !/^(?:\d+(?:\/photo|\/places\/\d+\/photo|\/reactions\/(?:like|bookmark)|\/comments(?:\/\d+(?:\/like)?)?)?)?$/.test(
      path,
    )
  )
    return NextResponse.json(
      { success: false, error: { message: "잘못된 코스 경로입니다." } },
      { status: 404 },
    );
  try {
    const url = new URL(request.url);
    const isWrite = request.method !== "GET";
    const origin = request.headers.get("origin");
    if (isWrite && origin && origin !== url.origin)
      return NextResponse.json(
        { success: false, error: { message: "허용되지 않은 요청입니다." } },
        { status: 403 },
      );
    const base =
      process.env.API_BASE_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!base) throw new Error("Missing API_BASE_URL");
    const stored = await getStoredAuth();
    const headers =
      isWrite || stored.accessToken || stored.refreshToken
        ? await getAuthorizationHeaders()
        : {};
    const body = ["POST", "PUT", "PATCH"].includes(request.method)
      ? await request.text()
      : undefined;
    if (body && body.length > 5800000)
      return NextResponse.json(
        { success: false, error: { message: "입력 내용이 너무 큽니다." } },
        { status: 413 },
      );
    const response = await fetch(
      `${base.replace(/\/$/, "")}/api/v1/courses${path ? `/${path}` : ""}${url.search}`,
      {
        method: request.method,
        headers: {
          Accept: "application/json",
          ...(body ? { "Content-Type": "application/json" } : {}),
          ...headers,
        },
        body: body || undefined,
        cache: "no-store",
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(120000)]),
      },
    );
    if (response.status === 422)
      return NextResponse.json(
        {
          success: false,
          error: {
            code: "INVALID_COURSE_INPUT",
            message:
              "입력 내용을 확인해 주세요. 코스 공개에는 2~8곳의 장소가 필요합니다.",
          },
        },
        { status: 422 },
      );
    return new NextResponse(await response.arrayBuffer(), {
      status: response.status,
      headers: {
        "Content-Type":
          response.headers.get("content-type") ?? "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof AuthBackendError) return authErrorResponse(error);
    return NextResponse.json(
      {
        success: false,
        error: {
          code: "COURSE_API_UNAVAILABLE",
          message:
            "코스 서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요.",
        },
      },
      { status: 503 },
    );
  }
}
export const GET = proxy;
export const POST = proxy;
export const PUT = proxy;
export const PATCH = proxy;
export const DELETE = proxy;
