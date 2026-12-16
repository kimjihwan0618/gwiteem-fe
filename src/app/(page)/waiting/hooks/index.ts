import { useAccount, useContactCode } from "@/app/(page)/hooks/use-account";
import { destination } from "@/app/(page)/type/account";
import type { Rule } from "../model";
export function useRecipient(rule: Rule, enabled: boolean) {
  const kind = rule.channel === "이메일" ? "email" : "phone";
  const { status } = useAccount(enabled);
  const request = useContactCode("waiting", kind);
  const address = destination(status.data, kind, rule.recipientId);
  return { kind, status, request, address } as const;
}
