import type { Metadata } from "next";

export const siteUrl = "https://gwiteem.com";
export const siteName = "귀띔";
export const siteDescription =
  "일상·관계·직장·소비·취향·여행의 질문을 묶어 공유하고, 사람들의 생각과 친구의 속마음을 비교해 보세요. 귀띔에서 생각을 나누고 좋은 곳을 이어가요.";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  index = false,
): Metadata {
  const url = new URL(path, siteUrl).toString();
  const image = {
    url: new URL("/brand/gwiteem-share.png?v=ko2", siteUrl).toString(),
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "귀띔 — 생각을 나누고, 좋은 곳을 잇다.",
  };
  return {
    title: { absolute: title },
    description,
    keywords: ["귀띔", "gwiteem", "일상 고민", "선택", "투표", "커뮤니티"],
    alternates: { canonical: url },
    robots: { index, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName,
      title,
      description,
      url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}
