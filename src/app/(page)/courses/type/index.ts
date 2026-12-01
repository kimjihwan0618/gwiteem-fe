import { z } from "zod";
export const purposes = ["데이트", "친구", "혼자", "가족"] as const;
export const placeSchema = z.object({
  provider_id: z.string().trim().min(1).max(120),
  name: z.string().trim().min(1, "장소 이름을 입력해 주세요.").max(120),
  address: z.string().trim().max(300),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  note: z.string().trim().max(1000),
  photo: z.string().max(700000).nullable().optional(),
  has_photo: z.boolean().optional(),
});
export const courseWriteSchema = z
  .object({
    title: z.string().trim().min(1, "코스 제목을 입력해 주세요.").max(100),
    description: z.string().trim().max(5000),
    region: z.string().trim().max(80),
    purpose: z.enum(purposes),
    duration_minutes: z.number().int().min(1).max(10080).nullable(),
    budget: z.string().trim().max(80),
    status: z.enum(["draft", "published"]),
    places: z
      .array(placeSchema.omit({ has_photo: true }))
      .max(8, "장소는 최대 8곳까지 추가할 수 있어요."),
    revision: z.number().int().positive().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.status === "published" && data.places.length < 2)
      ctx.addIssue({
        code: "custom",
        message: "두 곳 이상의 장소를 입력해 주세요.",
        path: ["places"],
      });
    if (
      new Set(data.places.map((p) => p.provider_id)).size !== data.places.length
    )
      ctx.addIssue({
        code: "custom",
        message: "같은 장소가 중복되었습니다.",
        path: ["places"],
      });
  });
export const courseSchema = z.object({
  has_photo: z.boolean().default(false),
  id: z.number(),
  title: z.string(),
  description: z.string(),
  region: z.string(),
  purpose: z.enum(purposes),
  duration_minutes: z.number().nullable(),
  budget: z.string(),
  status: z.enum(["draft", "published"]),
  revision: z.number(),
  author_name: z.string(),
  is_mine: z.boolean(),
  created_at: z.string(),
  updated_at: z.string(),
  places: z.array(placeSchema),
  like_count: z.number(),
  comment_count: z.number(),
  is_liked: z.boolean(),
  is_saved: z.boolean(),
});
export const coursePageSchema = z.object({
  items: z.array(courseSchema),
  next_cursor: z.string().nullable(),
});
export const courseCommentSchema = z.object({
  id: z.number(),
  parent_id: z.number().nullable(),
  author_name: z.string(),
  avatar_url: z.string().nullable().optional(),
  is_mine: z.boolean(),
  content: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
  like_count: z.number(),
  is_liked: z.boolean(),
});
export const commentPageSchema = z.object({
  items: z.array(courseCommentSchema),
  next_cursor: z.string().nullable(),
  total_count: z.number(),
});
export const mutationSchema = z.object({ id: z.number() });
export type Course = z.infer<typeof courseSchema>;
export type CourseWrite = z.infer<typeof courseWriteSchema>;
export type CoursePlace = z.infer<typeof placeSchema>;
export type CourseComment = z.infer<typeof courseCommentSchema>;
export type CourseScope = "all" | "mine" | "saved";
