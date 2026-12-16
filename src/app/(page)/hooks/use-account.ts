import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";
import {
  accountSchema,
  profileSchema,
  type ContactKind,
} from "@/app/(page)/type/account";
const path = "/api/user/account";
export function useAccount(enabled = true) {
  const { user, setUser } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.account(user?.id ?? null);
  const status = useQuery({
    queryKey,
    enabled: enabled && !!user,
    retry: false,
    queryFn: async ({ signal }) =>
      (await apiClient(path, accountSchema, { signal, cache: "no-store" }))
        .data,
  });
  async function refresh() {
    await client.invalidateQueries({ queryKey });
    const data = client.getQueryData<typeof status.data>(queryKey);
    if (user && data)
      setUser({ ...user, name: data.nickname, email: data.email });
  }
  const nickname = useMutation({
    mutationFn: (nickname: string) =>
      apiClient(path, profileSchema, { method: "PATCH", body: { nickname } }),
    onSuccess: refresh,
  });
  return { status, nickname };
}
export function useContactCode(
  scope: "account" | "waiting",
  kind: ContactKind,
  password?: string,
) {
  const { user, setUser } = useAuth();
  const client = useQueryClient();
  const queryKey = queryKeys.account(user?.id ?? null);
  return useMutation({
    gcTime: 0,
    retry: false,
    mutationFn: async ({
      phone: address,
      code,
    }: {
      phone: string;
      code?: string;
    }) =>
      (
        await apiClient(path, code ? z.string() : z.null(), {
          method: "POST",
          body: { scope, kind, address, code, password },
        })
      ).data,
    onSuccess: async (result, variables) => {
      if (!result) return;
      if (scope === "account" && user && kind === "email")
        setUser({ ...user, email: variables.phone });
      await client.invalidateQueries({ queryKey });
    },
  });
}
