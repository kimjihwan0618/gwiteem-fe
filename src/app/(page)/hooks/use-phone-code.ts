import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { apiClient } from "@/lib/api/client";
export function usePhoneCode(purpose: "register" | "reset") {
  return useMutation({
    gcTime: 0,
    retry: false,
    mutationFn: async (body: { phone: string; code?: string }) =>
      (
        await apiClient(
          "/api/auth/phone/verification",
          body.code ? z.string() : z.null(),
          { method: "POST", body: { ...body, purpose } },
        )
      ).data,
  });
}
