"use client";

import { LoginForm } from "@/components/domain/auth/LoginForm";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useLoginMutation, useSocialLoginMutation } from "./hooks";
import { loginPageStyles } from "./styles";

export default function LoginPage() {
  const loginMutation = useLoginMutation();
  const socialLoginMutation = useSocialLoginMutation();

  return (
    <main className={loginPageStyles.root}>
      <header className={loginPageStyles.header}>
        <Link href="/" className={loginPageStyles.logo}>
          <BrandLogo />
        </Link>
        <Link href="/" className={loginPageStyles.backLink}>
          <ArrowLeft size={17} /> 메인으로
        </Link>
      </header>

      <section className={loginPageStyles.formContent}>
        <LoginForm
          loginMutation={loginMutation}
          socialLoginMutation={socialLoginMutation}
        />
      </section>

      <footer className={loginPageStyles.footer}>
        <span>© 2026 귀띔</span>
        <nav className={loginPageStyles.footerLinks}>
          <Link href="/policies/terms">이용약관</Link>
          <Link href="/policies/privacy">개인정보 처리방침</Link>
        </nav>
      </footer>
    </main>
  );
}
