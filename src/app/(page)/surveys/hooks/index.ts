"use client";
import { useEffect, useRef } from "react";
import { z } from "zod";
import { useToast } from "@/components/ui/ToastProvider";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import {
  surveyDraftSchema,
  type SurveyDraftRequest,
  surveyDetailSchema,
  surveyListSchema,
  type SurveyCreate,
} from "../type";

export function useSurveyGuestMigration() {
  const { user, isReady } = useAuth();
  const client = useQueryClient();
  const toast = useToast();
  const attempted = useRef<string | number | null>(null);
  const { mutate } = useMutation({
    mutationFn: () =>
      apiClient(
        "/api/surveys/migrate",
        z.object({ migrated_count: z.number() }),
        { method: "POST" },
      ),
    retry: 1,
    onSuccess: () =>
      client.invalidateQueries({ queryKey: queryKeys.surveys.all }),
    onError: () =>
      toast.error(
        "이전 참여 기록을 연결하지 못했어요. 페이지를 새로고침해 주세요.",
      ),
  });
  useEffect(() => {
    if (!user) {
      attempted.current = null;
      return;
    }
    if (isReady && attempted.current !== user.id) {
      attempted.current = user.id;
      mutate();
    }
  }, [user, isReady, mutate]);
}

export function useSurveys(query: string, enabled = true) {
  const { user, isReady } = useAuth();
  return useInfiniteQuery({
    queryKey: queryKeys.surveys.list(query, user?.id ?? null),
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }) =>
      apiClient(`/api/surveys?${query}&offset=${pageParam}`, surveyListSchema, {
        signal,
      }),
    getNextPageParam: (last) => last.data.next_offset ?? undefined,
    enabled: isReady && enabled,
  });
}
export function useSurvey(slug: string, compare: string) {
  const { user, isReady } = useAuth();
  return useQuery({
    queryKey: queryKeys.surveys.detail(slug, compare, user?.id ?? null),
    queryFn: ({ signal }) =>
      apiClient(
        `/api/surveys/${encodeURIComponent(slug)}?${new URLSearchParams(compare ? { compare } : {})}`,
        surveyDetailSchema,
        { signal },
      ),
    select: (response) => response.data,
    enabled: isReady,
  });
}
export function useCreateSurvey() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (body: SurveyCreate) =>
      apiClient("/api/surveys", surveyDetailSchema, { method: "POST", body }),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: queryKeys.surveys.all }),
  });
}
export function useSurveyAction(slug: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (
      action:
        | { kind: "responses"; answers: number[] }
        | { kind: "share"; enabled: boolean },
    ) =>
      apiClient(
        `/api/surveys/${encodeURIComponent(slug)}/${action.kind}`,
        surveyDetailSchema,
        {
          method: "POST",
          body:
            action.kind === "responses"
              ? { answers: action.answers }
              : { enabled: action.enabled },
        },
      ),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: queryKeys.surveys.all }),
  });
}

export function useDeleteSurvey(slug: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: () =>
      apiClient(`/api/surveys/${encodeURIComponent(slug)}`, z.null(), {
        method: "DELETE",
      }),
    onSuccess: () =>
      client.invalidateQueries({ queryKey: queryKeys.surveys.all }),
  });
}

export function useGenerateSurveyDraft() {
  return useMutation({
    mutationFn: (body: SurveyDraftRequest) =>
      apiClient("/api/surveys/ai-draft", surveyDraftSchema, {
        method: "POST",
        body,
      }),
    retry: false,
  });
}
