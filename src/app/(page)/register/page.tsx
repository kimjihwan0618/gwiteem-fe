"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { RegisterForm } from "@/components/domain/auth/RegisterForm";
import {
  useConfirmEmailVerificationCodeMutation,
  useNicknameAvailabilityMutation,
  useRegisterMutation,
  useSendEmailVerificationCodeMutation,
} from "./hooks";
import { registerPageStyles } from "./styles";

export default function RegisterPage() {
  const registerMutation = useRegisterMutation();
  const nicknameAvailabilityMutation = useNicknameAvailabilityMutation();
  const sendCodeMutation = useSendEmailVerificationCodeMutation();
  const confirmCodeMutation = useConfirmEmailVerificationCodeMutation();

  return (
    <main className={registerPageStyles.root}>
      <header className={registerPageStyles.header}>
        <Link href="/" className={registerPageStyles.logo}>
          <BrandLogo />
        </Link>
        <Link href="/" className={registerPageStyles.backLink}>
          <ArrowLeft size={17} /> 메인으로
        </Link>
      </header>

      <section className={registerPageStyles.formContent}>
        <RegisterForm
          registerMutation={registerMutation}
          nicknameAvailabilityMutation={nicknameAvailabilityMutation}
          sendCodeMutation={sendCodeMutation}
          confirmCodeMutation={confirmCodeMutation}
        />
      </section>

      <footer className={registerPageStyles.footer}>
        <span>© 2026 귀뜸</span>
        <nav className={registerPageStyles.footerLinks}>
          <Link href="/policies/terms">이용약관</Link>
          <Link href="/policies/privacy">개인정보 처리방침</Link>
        </nav>
      </footer>
    </main>
  );
}
