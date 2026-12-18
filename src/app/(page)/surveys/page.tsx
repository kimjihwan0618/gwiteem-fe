import { pageMetadata } from "@/lib/seo";
import SurveyHome from "./SurveyHome";
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return pageMetadata(
    "속마음 | 귀띔",
    "궁금한 질문에 답하고 다른 사람들의 생각을 확인해 보세요.",
    "/surveys",
    Object.keys(await searchParams).length === 0,
  );
}
export default function Page() {
  return <SurveyHome />;
}
