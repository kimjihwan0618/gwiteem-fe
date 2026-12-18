import { pageMetadata, siteDescription, siteName, siteUrl } from "@/lib/seo";
import SurveyHome from "../surveys/SurveyHome";
import { Landing } from "./Landing";
import { redirect } from "next/navigation";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ searchParams }: Props) {
  const params = await searchParams;
  // 검색 노출은 기본 목록에 한정하고 상세 모달·필터·내 기록 URL은 제외한다.
  const isMainPage = Object.keys(params).every(
    (key) => key.startsWith("utm_") || ["gclid", "fbclid"].includes(key),
  );
  return pageMetadata(
    params.view === "my" ? "마이 | 귀띔" : "귀띔 | 당신의 일상에 귀띔해 드려요",
    siteDescription,
    "/",
    isMainPage,
  );
}

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  if (params.view === "my") return <SurveyHome />;
  if (["category", "sort", "q", "scope"].some((key) => key in params)) {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (typeof value === "string") query.set(key, value);
    }
    redirect("/surveys?" + query);
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteName,
            alternateName: "gwiteem",
            url: siteUrl,
            description: siteDescription,
            inLanguage: "ko-KR",
          }).replace(/</g, "\\u003c"),
        }}
      />
      <Landing />
    </>
  );
}
