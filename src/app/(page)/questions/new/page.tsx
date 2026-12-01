import { pageMetadata } from "@/lib/seo";
import NewQuestionPage from "../../surveys/SurveyEditor";

export const metadata = pageMetadata(
  "질문 묶음 만들기 | 귀띔",
  "궁금한 질문을 묶어 공개하거나 링크로 공유하고 사람들의 생각을 모아보세요.",
  "/questions/new",
  false,
);

export default function Page() {
  return <NewQuestionPage />;
}
