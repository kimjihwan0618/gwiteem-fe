import { PageShell } from "@/components/layout/PageShell";
import { pageMetadata } from "@/lib/seo";
import {
  ArrowLeft,
  Bell,
  ChevronRight,
  FileText,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import Link from "next/link";
import { styles } from "./styles";
export const metadata = pageMetadata(
  "설정 | 귀띔",
  "귀띔의 계정 설정과 약관 및 정책 안내",
  "/settings",
);
export default function SettingsPage() {
  return (
    <PageShell>
      <Link href="/?view=my" className={styles.back}>
        <ArrowLeft size={16} />
        마이로
      </Link>
      <div className={styles.intro}>
        <h1 className={styles.title}>설정</h1>
        <p className={styles.description}>
          나에게 맞는 귀띔, 안심하고 나누는 이야기.
        </p>
      </div>
      <div className={styles.grid}>
        <section className={styles.panel}>
          <h2 className={styles.heading}>약관 및 정책</h2>
          <Link href="/policies/terms" className={styles.link}>
            <span className={styles.inline}>
              <FileText size={18} />
              이용약관
            </span>
            <ChevronRight size={17} />
          </Link>
          <Link href="/policies/privacy" className={styles.link}>
            <span className={styles.inline}>
              <ShieldCheck size={18} />
              개인정보 처리방침
            </span>
            <ChevronRight size={17} />
          </Link>
          <Link href="/policies/community" className={styles.link}>
            <span className={styles.inline}>
              <FileText size={18} />
              서비스 운영정책
            </span>
            <ChevronRight size={17} />
          </Link>
        </section>
        <section className={styles.panel}>
          <h2 className={styles.heading}>서비스 설정</h2>
          <div className={styles.row}>
            <span className={styles.inline}>
              <UserRound size={18} />
              계정 관리
            </span>
            <span className={styles.subtle}>준비 중</span>
          </div>
          <div className={styles.row}>
            <span className={styles.inline}>
              <Bell size={18} />
              알림 설정
            </span>
            <span className={styles.subtle}>준비 중</span>
          </div>
          <p className={styles.copy}>
            설정 화면을 준비하고 있어요. 약관 및 정책은 로그인 없이 확인할 수
            있습니다.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
