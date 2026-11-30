import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { CourseEditPage } from "../../CourseEditor";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return pageMetadata(
    "코스 수정 | 귀띔",
    "내 코스의 장소와 이야기를 수정하세요.",
    `/courses/${encodeURIComponent(slug)}/edit`,
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const id = Number(slug);
  if (!/^\d+$/.test(slug) || !Number.isSafeInteger(id) || id < 1) notFound();
  return <CourseEditPage id={id} />;
}
