import { z } from "zod";
export const profileSchema = z.object({
  id: z.number(),
  nickname: z.string(),
  provider: z.string(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
});
export const recipientSchema = z.object({
  id: z.number(),
  kind: z.enum(["phone", "email"]),
  address: z.string(),
});
export const accountSchema = profileSchema.extend({
  recipients: z.array(recipientSchema),
});
export const contactSchema = z
  .object({
    scope: z.enum(["account", "waiting"]),
    kind: z.enum(["phone", "email"]),
    address: z.string().max(255),
    code: z
      .string()
      .regex(/^[0-9]{6}$/)
      .optional(),
    password: z.string().max(128).optional(),
  })
  .refine((v) =>
    v.kind === "phone"
      ? /^010[0-9]{8}$/.test(v.address)
      : z.string().email().safeParse(v.address).success,
  );
export type Account = z.infer<typeof accountSchema>;
export type ContactKind = "phone" | "email";
export function destination(
  account: Account | undefined,
  kind: ContactKind,
  id?: number,
) {
  if (!account) return null;
  if (id !== undefined)
    return account.recipients.find((r) => r.id === id && r.kind === kind)
      ?.address;
  return kind === "email" && account.provider !== "local"
    ? null
    : account[kind];
}
