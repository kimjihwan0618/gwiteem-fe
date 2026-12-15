import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";

const path = "/api/auth/phone";
export function useWaitingPhone(enabled: boolean) {
  const { user } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.waitingPhone(user?.id ?? null);
  const status = useQuery({
    queryKey,
    enabled: enabled && !!user,
    retry: false,
    queryFn: async ({ signal }) =>
      (
        await apiClient(path, z.string().nullable(), {
          signal,
          cache: "no-store",
        })
      ).data,
  });
  const request = useMutation({
    retry: false,
    gcTime: 0,
    mutationFn: async (body: { phone: string; code?: string }) =>
      (
        await apiClient(path, body.code ? z.string() : z.null(), {
          method: "POST",
          body,
        })
      ).data,
    onSuccess: async (data) => {
      if (data) {
        await client.cancelQueries({ queryKey });
        client.setQueryData(queryKey, data);
      }
    },
  });
  return { status, request };
}
