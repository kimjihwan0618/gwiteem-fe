"use client";
import {
  releasePreview,
  useReleasePreview,
} from "@/app/(page)/hooks/use-release-preview";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { useAccount, useContactCode } from "@/app/(page)/hooks/use-account";
import { PhoneCode } from "@/components/domain/auth/PhoneCode";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { BrandLoading } from "@/components/ui/BrandLoading";
import { useToast } from "@/components/ui/ToastProvider";
import type { ContactKind } from "@/app/(page)/type/account";
import { s } from "./styles";

function Editor({
  kind,
  local,
  close,
}: {
  kind: ContactKind;
  local: boolean;
  close: () => void;
}) {
  const [password, setPassword] = useState("");
  const request = useContactCode("account", kind, local ? password : undefined);
  const toast = useToast();
  return (
    <div className={s.edit}>
      <p className={s.hint}>
        인증하면 계정의 기본 연락처가 바로 바뀝니다.{" "}
        {local
          ? "변경된 연락처로 로그인할 수 있어요."
          : "소셜 로그인 정보는 유지돼요."}
      </p>
      {local && (
        <label className={s.field}>
          현재 비밀번호
          <Input
            type="password"
            autoComplete="current-password"
            disabled={request.isPending}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              request.reset();
            }}
          />
        </label>
      )}
      <fieldset disabled={local && !password}>
        <PhoneCode
          email={kind === "email"}
          request={request}
          onVerified={() => {
            toast.success("연락처를 저장했어요.");
            close();
          }}
        />
      </fieldset>
      <Button variant="ghost" disabled={request.isPending} onClick={close}>
        취소
      </Button>
    </div>
  );
}
export function AccountPanel() {
  const preparing = useReleasePreview();
  const { user, isReady } = useAuth();
  const { status, nickname } = useAccount();
  const [editing, setEditing] = useState<ContactKind | null>(null);
  const [name, setName] = useState<string | null>(null);
  const toast = useToast();
  if (!isReady) return <BrandLoading />;
  if (!user)
    return (
      <Link
        className={buttonVariants()}
        href={{ pathname: "/login", query: { next: "/settings/account" } }}
      >
        로그인 후 계정 관리
      </Link>
    );
  if (status.isPending) return <BrandLoading />;
  if (status.isError)
    return (
      <div role="alert" className={s.error}>
        {status.error.message}{" "}
        <Button onClick={() => status.refetch()}>다시 시도</Button>
      </div>
    );
  const a = status.data;
  const local = a.provider === "local";
  const provider =
    (
      {
        local: "귀띔",
        google: "Google",
        naver: "네이버",
        kakao: "카카오",
      } as Record<string, string>
    )[a.provider] ?? a.provider;
  return (
    <div className={s.panel}>
      <section className={s.section}>
        <div className={s.row}>
          <label className={s.heading} htmlFor="nickname">
            닉네임
          </label>
          {local && <span className={s.badge}>{provider} 로그인</span>}
        </div>
        <form
          className={s.row}
          onSubmit={(e) => {
            e.preventDefault();
            if (releasePreview) return preparing();
            if (
              name?.trim() &&
              name.trim() !== a.nickname &&
              !nickname.isPending
            )
              nickname.mutate(name.trim(), {
                onSuccess: () => {
                  setName(null);
                  toast.success("닉네임을 저장했어요.");
                },
              });
          }}
        >
          <Input
            id="nickname"
            className={s.nickname}
            maxLength={50}
            value={name ?? a.nickname}
            disabled={nickname.isPending}
            onChange={(e) => {
              setName(e.target.value);
              nickname.reset();
            }}
          />
          <Button
            type="submit"
            className={s.save}
            disabled={
              !releasePreview &&
              (!name?.trim() ||
                name.trim() === a.nickname ||
                nickname.isPending)
            }
          >
            저장
          </Button>
        </form>
        {nickname.error && (
          <p role="alert" className={s.error}>
            {nickname.error.message}
          </p>
        )}
        {name !== null && !name.trim() && (
          <p className={s.error} role="alert">
            닉네임을 입력해 주세요.
          </p>
        )}
      </section>
      {(["email", "phone"] as const).map((kind) => {
        const locked = !local && kind === "email";
        return (
          <section className={s.section} key={kind}>
            <div className={s.row}>
              <div className={s.body}>
                <h2 className={s.heading}>
                  {kind === "email" ? "이메일" : "휴대전화"}
                </h2>
                <p className={s.value}>{a[kind] ?? "미등록"}</p>
              </div>
              {locked && <span className={s.badge}>{provider} 로그인</span>}
              {!locked && editing !== kind && (
                <Button
                  variant="secondary"
                  disabled={!!editing}
                  onClick={() =>
                    releasePreview ? preparing() : setEditing(kind)
                  }
                >
                  {a[kind] ? "변경" : "추가 인증"}
                </Button>
              )}
            </div>
            {editing === kind && (
              <Editor
                kind={kind}
                local={local}
                close={() => setEditing(null)}
              />
            )}
          </section>
        );
      })}
      {local && (
        <div className={s.section}>
          <Link
            className={buttonVariants({ variant: "secondary" })}
            href="/password-reset"
          >
            비밀번호 재설정
          </Link>
        </div>
      )}
    </div>
  );
}
