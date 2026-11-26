import Link from "next/link";
import { siteFooterStyles as styles } from "./styles";
export function SiteFooter() {
  return (
    <footer className={styles.root}>
      <div>
        <span className={styles.brand}>귀띔</span>
        <p className={styles.description}>생각을 나누고, 좋은 곳을 잇다.</p>
        <p className={styles.copyright}>© 2026 귀띔</p>
      </div>
      <nav className={styles.links} aria-label="약관 및 정책">
        <Link href="/policies/terms" className={styles.link}>
          이용약관
        </Link>
        <Link href="/policies/privacy" className={styles.privacyLink}>
          개인정보 처리방침
        </Link>
        <Link href="/policies/community" className={styles.link}>
          서비스 운영정책
        </Link>
      </nav>
    </footer>
  );
}
