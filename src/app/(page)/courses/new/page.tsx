import { pageMetadata } from "@/lib/seo";
import { CourseEditor } from "../CourseEditor";
export const metadata = pageMetadata(
  "코스 만들기 | 귀띔",
  "장소와 방문 순서를 골라 나만의 코스를 만드세요.",
  "/courses/new",
);
export default function Page() {
  return <CourseEditor />;
}
