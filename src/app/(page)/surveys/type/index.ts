import { z } from "zod";

export const questionSchema = z.object({
  title: z.string().trim().min(2, "질문을 2자 이상 작성해 주세요.").max(200),
  options: z
    .array(z.string().trim().min(1, "선택지를 입력해 주세요.").max(100))
    .min(2)
    .max(4)
    .refine(
      (items) =>
        new Set(items.map((v) => v.toLowerCase())).size === items.length,
      "선택지는 서로 다르게 작성해 주세요.",
    ),
});
export const surveyCreateSchema = z.object({
  category: z.string().min(1, "카테고리를 선택해 주세요."),
  title: z.string().trim().min(2, "제목을 2자 이상 작성해 주세요.").max(200),
  description: z.string().trim().max(500),
  visibility: z.enum(["public", "unlisted"]),
  questions: z.array(questionSchema).min(1).max(12),
});
export const surveyItemSchema = z.object({
  slug: z.string(),
  category: z.string(),
  category_label: z.string(),
  title: z.string(),
  description: z.string(),
  visibility: z.enum(["public", "unlisted"]),
  question_count: z.number(),
  participant_count: z.number(),
  is_demo: z.boolean(),
  is_author: z.boolean(),
  created_at: z.string(),
});
export const surveyDetailSchema = surveyItemSchema.extend({
  questions: z.array(questionSchema),
  my_answers: z.array(z.number()).nullable(),
  share_token: z.string().nullable(),
  results: z.array(z.array(z.number())).nullable(),
  friend_answers: z.array(z.number()).nullable(),
});
export const surveyListSchema = z.object({
  items: z.array(surveyItemSchema),
  next_offset: z.number().nullable(),
});
export type SurveyItem = z.infer<typeof surveyItemSchema>;
export type SurveyDetail = z.infer<typeof surveyDetailSchema>;
export type SurveyCreate = z.infer<typeof surveyCreateSchema>;

export const surveyDraftRequestSchema = z.object({
  category: z.string().min(1),
  prompt: z.string().trim().min(5, "주제를 5자 이상 입력해 주세요.").max(1500),
  question_count: z.number().int().min(1).max(12),
});
export const surveyDraftSchema = surveyCreateSchema.pick({
  title: true,
  description: true,
  questions: true,
});
export type SurveyDraftRequest = z.infer<typeof surveyDraftRequestSchema>;
export type SurveyDraft = z.infer<typeof surveyDraftSchema>;
