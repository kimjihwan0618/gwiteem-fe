import { pageMetadata } from "@/lib/seo";
import NewQuestionPage from "../../surveys/SurveyEditor";

export const metadata = pageMetadata(
  "질문 묶음 만들기 | 귀띔",
  "직접 작성하거나 AI로 질문 묶음 초안을 만들고, 내용을 확인한 뒤 공개하거나 링크로 공유해 보세요.",
  "/questions/new",
  false,
);

export default function Page() {
  return <NewQuestionPage />;
}
