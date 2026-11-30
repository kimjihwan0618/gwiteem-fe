import { Suspense } from "react";
import { redirect } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { CoursesPage } from "./CoursesPage";
export const metadata = pageMetadata(
  "발걸음 | 귀띔",
  "좋은 장소를 엮은 코스를 발견하고, 나만의 발걸음을 나누세요.",
  "/courses",
);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { scope } = await searchParams;
  if (scope === "mine" || scope === "saved")
    redirect(`/?view=my&courses=${scope}`);
  return (
    <Suspense>
      <CoursesPage />
    </Suspense>
  );
}
