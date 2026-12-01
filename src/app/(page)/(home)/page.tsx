import { pageMetadata, siteDescription, siteName, siteUrl } from "@/lib/seo";
import HomePage from "../surveys/SurveyHome";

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
    params.view === "my"
      ? "마이 | 귀띔"
      : "속마음 | 귀띔 — 질문으로 서로를 알아가요",
    siteDescription,
    "/",
    isMainPage,
  );
}

export default function Page() {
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
      <HomePage />
    </>
  );
}
