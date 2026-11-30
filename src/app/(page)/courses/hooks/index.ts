"use client";
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { useToast } from "@/components/ui/ToastProvider";
import {
  commentPageSchema,
  coursePageSchema,
  courseSchema,
  mutationSchema,
  type CourseScope,
  type CourseWrite,
} from "../type";

export function useCourses(q: string, purpose: string, scope: CourseScope) {
  const { user, isReady } = useAuth();
  return useInfiniteQuery({
    queryKey: queryKeys.courses.list(q, purpose, scope, user?.id ?? null),
    initialPageParam: null as string | null,
    enabled: isReady && (scope === "all" || !!user),
    queryFn: ({ pageParam, signal }) => {
      const params = new URLSearchParams({ q, purpose, scope });
      if (pageParam) params.set("cursor", pageParam);
      return apiClient(`/api/courses?${params}`, coursePageSchema, { signal });
    },
    getNextPageParam: (page) => page.data.next_cursor ?? undefined,
  });
}
export function useCourse(id: number) {
  const { user, isReady } = useAuth();
  return useQuery({
    queryKey: queryKeys.courses.detail(id, user?.id ?? null),
    enabled: isReady && id > 0,
    queryFn: ({ signal }) =>
      apiClient(`/api/courses/${id}`, courseSchema, { signal }),
    retry: false,
  });
}
export function useCourseComments(id: number, enabled: boolean) {
  const { user, isReady } = useAuth();
  return useInfiniteQuery({
    queryKey: queryKeys.courses.comments(id, user?.id ?? null),
    enabled: isReady && enabled,
    initialPageParam: null as string | null,
    queryFn: ({ pageParam, signal }) =>
      apiClient(
        `/api/courses/${id}/comments${pageParam ? `?cursor=${pageParam}` : ""}`,
        commentPageSchema,
        { signal },
      ),
    getNextPageParam: (page) => page.data.next_cursor ?? undefined,
  });
}
type Action = {
  path?: string;
  method: "POST" | "PUT" | "PATCH" | "DELETE";
  body?: CourseWrite | { content: string; parent_id?: number | null };
};
export function useCourseMutation() {
  const client = useQueryClient();
  const toast = useToast();
  return useMutation({
    mutationFn: ({ path = "", method, body }: Action) =>
      apiClient(`/api/courses${path}`, mutationSchema, { method, body }),
    onSuccess: async (response) => {
      toast.success(response.message ?? "처리했습니다.");
      await client.invalidateQueries({ queryKey: queryKeys.courses.all });
    },
    onError: (error: Error) => toast.error(error.message),
  });
}
