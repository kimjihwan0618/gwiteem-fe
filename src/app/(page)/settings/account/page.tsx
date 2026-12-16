import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { pageMetadata } from "@/lib/seo";
import { styles } from "../styles";
import { AccountPanel } from "./AccountPanel";
export const metadata = {
  ...pageMetadata(
    "계정 관리 | 귀띔",
    "닉네임과 인증한 연락처 관리",
    "/settings/account",
  ),
  robots: { index: false, follow: false },
};
export default function AccountPage() {
  return (
    <PageShell>
      <Link href="/settings" className={styles.back}>
        <ArrowLeft size={16} />
        설정으로
      </Link>
      <div className={styles.intro}>
        <h1 className={styles.title}>계정 관리</h1>
      </div>
      <AccountPanel />
    </PageShell>
  );
}
