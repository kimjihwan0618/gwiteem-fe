import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function runtimeValue(name: string): string {
  // 동적 이름 조회로 공개 환경변수의 빌드 시 치환을 피한다.
  return process.env[name]?.trim() ?? "";
}

export function GET() {
  const javascriptKey =
    runtimeValue("NEXT_PUBLIC_KAKAO_MAP_JS_KEY") ||
    runtimeValue("NEXT_PUBLIC_KAKAO_MAP_KEY") ||
    "";
  // 브라우저용 JavaScript 키만 공개한다. REST 키는 절대 반환하지 않는다.
  return NextResponse.json(
    { success: true, data: { javascriptKey } },
    { headers: { "Cache-Control": "no-store" } },
  );
}
