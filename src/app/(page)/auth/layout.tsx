import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "로그인 연결 | 귀띔",
  "귀띔 로그인 연결을 처리합니다.",
  "/auth",
  false,
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
