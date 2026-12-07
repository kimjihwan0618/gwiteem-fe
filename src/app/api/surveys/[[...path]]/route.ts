import { NextResponse } from "next/server";
import { proxyChoiceApi } from "../../choices/_lib/backend";
import {
  surveyCreateSchema,
  surveyDraftRequestSchema,
} from "@/app/(page)/surveys/type";
import { z } from "zod";

type Context = { params: Promise<{ path?: string[] }> };
export async function DELETE(request: Request, context: Context) {
  const { path = [] } = await context.params;
  if (path.length !== 1) return new NextResponse(null, { status: 404 });
  return proxyChoiceApi(
    request,
    `/api/v1/surveys/${encodeURIComponent(path[0])}`,
    {
      method: "DELETE",
      requiresAuth: true,
    },
  );
}
export async function GET(request: Request, context: Context) {
  const { path = [] } = await context.params;
  if (path.length > 1) return new NextResponse(null, { status: 404 });
  return proxyChoiceApi(
    request,
    `/api/v1/surveys${path.length ? "/" + encodeURIComponent(path[0]) : ""}${new URL(request.url).search}`,
  );
}
export async function POST(request: Request, context: Context) {
  const { path = [] } = await context.params;
  if (path.length === 1 && path[0] === "migrate") {
    return proxyChoiceApi(request, "/api/v1/surveys/migrate", {
      method: "POST",
      requiresAuth: true,
    });
  }
  const isAiDraft = path.length === 1 && path[0] === "ai-draft";
  const schema = isAiDraft
    ? surveyDraftRequestSchema
    : path.length === 0
      ? surveyCreateSchema
      : path.length === 2 && path[1] === "responses"
        ? z.object({
            answers: z.array(z.number().int().min(0).max(3)).min(1).max(12),
          })
        : path.length === 2 && path[1] === "share"
          ? z.object({ enabled: z.boolean() })
          : null;
  if (!schema) return new NextResponse(null, { status: 404 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success)
    return NextResponse.json(
      {
        success: false,
        data: null,
        message: parsed.error.issues[0]?.message ?? "입력을 확인해 주세요.",
      },
      { status: 400 },
    );
  return proxyChoiceApi(
    request,
    `/api/v1/surveys${path.length ? "/" + path.map(encodeURIComponent).join("/") : ""}`,
    {
      method: "POST",
      body: JSON.stringify(parsed.data),
      requiresAuth: path.length === 0 || isAiDraft,
    },
  );
}
