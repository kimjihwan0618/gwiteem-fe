"use client";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import { directionsResponseSchema, type RouteMode } from "../type/directions";
import type { CoursePlace } from "../type";

export function useDirections(
  from: CoursePlace | undefined,
  to: CoursePlace | undefined,
  mode: RouteMode | null,
) {
  const params = new URLSearchParams({
    mode: mode ?? "walk",
    start_x: String(from?.longitude ?? 0),
    start_y: String(from?.latitude ?? 0),
    end_x: String(to?.longitude ?? 0),
    end_y: String(to?.latitude ?? 0),
  });
  return useQuery({
    queryKey: queryKeys.courses.directions(params.toString()),
    enabled: mode !== null && !!from && !!to,
    retry: false,
    staleTime: 60000,
    refetchOnWindowFocus: false,
    queryFn: ({ signal }) =>
      apiClient(`/api/courses/directions?${params}`, directionsResponseSchema, {
        signal,
      }),
  });
}
