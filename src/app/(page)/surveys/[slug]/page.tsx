import { pageMetadata } from "@/lib/seo";
import SurveyPage from "../SurveyPage";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return pageMetadata(
    "속마음 나누기 | 귀띔",
    "질문에 답하고 사람들의 생각과 친구의 속마음을 비교해 보세요.",
    `/surveys/${encodeURIComponent(slug)}`,
    false,
  );
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SurveyPage slug={slug} />;
}
