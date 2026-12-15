"use client";
import { Bell, Footprints, MessageCircle, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { ProfileMenu } from "../ProfileMenu";
import { appHeaderStyles as styles, navLinkVariants } from "./styles";
const menus = [
  { label: "속마음", href: "/", icon: MessageCircle },
  { label: "발걸음", href: "/courses", icon: Footprints },
  { label: "기다림", href: "/waiting", icon: Bell },
  { label: "마이", href: "/?view=my", icon: UserRound },
];
function Navigation() {
  const pathname = usePathname();
  const params = useSearchParams();
  const active = pathname.startsWith("/courses")
    ? 1
    : pathname.startsWith("/waiting")
      ? 2
      : params.get("view") === "my" || pathname.startsWith("/settings")
        ? 3
        : pathname === "/" ||
            pathname.startsWith("/questions") ||
            pathname.startsWith("/surveys")
          ? 0
          : -1;
  return (
    <nav className={styles.nav} aria-label="주 메뉴">
      {menus.map(({ label, href, icon: Icon }, index) => (
        <Link
          key={href}
          href={href}
          className={navLinkVariants({ active: active === index })}
          aria-current={active === index ? "page" : undefined}
        >
          <Icon size={18} className={styles.navIcon} />
          {label}
        </Link>
      ))}
      {active >= 0 && (
        <span
          aria-hidden="true"
          className={styles.indicator}
          style={{ transform: `translateX(${active * 100}%)` }}
        />
      )}
    </nav>
  );
}
export function AppHeader() {
  const { user, isReady } = useAuth();
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <BrandLogo />
        </Link>
        <Suspense fallback={<div className={styles.navPlaceholder} />}>
          <Navigation />
        </Suspense>
        <div className={styles.actions}>
          {isReady && !user && (
            <Link href="/login" className={styles.loginLink}>
              로그인
            </Link>
          )}
          {isReady && user && <ProfileMenu />}
        </div>
      </div>
    </header>
  );
}
