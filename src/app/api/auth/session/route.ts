import { NextResponse } from "next/server";
import { z } from "zod";
import {
  backendUserSummarySchema,
  type AuthUser,
} from "@/app/(page)/type/auth";
import {
  AuthBackendError,
  authErrorResponse,
  clearAuthSession,
  getAuthorizationHeaders,
  getStoredAuth,
  mapAuthUser,
  requestAuthBackend,
} from "@/app/api/auth/_lib/server";

export async function GET() {
  const stored = await getStoredAuth();
  let user: AuthUser | null = null;
  try {
    if (stored.accessToken || stored.refreshToken) {
      let headers = await getAuthorizationHeaders();
      const profile = () =>
        requestAuthBackend(
          "/api/v1/users/me",
          backendUserSummarySchema.extend({
            email: z.string().nullable().optional(),
          }),
          { headers },
        );
      const data = await profile().catch(async (error: unknown) => {
        if (
          !(error instanceof AuthBackendError) ||
          error.status !== 401 ||
          !stored.accessToken ||
          !stored.refreshToken
        )
          throw error;
        headers = await getAuthorizationHeaders(true);
        return profile();
      });
      user = mapAuthUser(data, data.email ?? undefined);
    } else if (stored.user) {
      await clearAuthSession();
    }
  } catch (error) {
    if (!(error instanceof AuthBackendError) || error.status !== 401)
      return authErrorResponse(error);
    await clearAuthSession();
  }
  return NextResponse.json({
    success: true,
    data: { user },
    message: user ? "인증 세션을 불러왔습니다." : "로그인 세션이 없습니다.",
  });
}
