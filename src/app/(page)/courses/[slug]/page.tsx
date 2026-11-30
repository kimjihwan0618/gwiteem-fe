import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { CourseDetail } from "../CourseDetail";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return pageMetadata(
    "함께 걷는 코스 | 귀띔",
    "장소와 방문 순서를 살펴보고 댓글로 이야기를 나누세요.",
    `/courses/${encodeURIComponent(slug)}`,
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
  return <CourseDetail id={id} />;
}
