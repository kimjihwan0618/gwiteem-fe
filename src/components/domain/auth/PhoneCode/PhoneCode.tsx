import { z } from "zod";
import { useState } from "react";
import type { UseMutationResult } from "@tanstack/react-query";
import {
  formatVerificationTime,
  useVerificationTimer,
} from "@/app/(page)/hooks/use-verification-timer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { s } from "./styles";

export function VerificationChoice({
  mobile,
  disabled,
  select,
}: {
  mobile: boolean;
  disabled: boolean;
  select: (value: boolean) => void;
}) {
  return (
    <fieldset disabled={disabled}>
      <legend className={s.label}>인증 방법</legend>
      <div className={s.choices}>
        {[false, true].map((value) => (
          <Button
            key={String(value)}
            type="button"
            aria-pressed={mobile === value}
            variant={mobile === value ? "primary" : "secondary"}
            onClick={() => {
              if (value !== mobile) select(value);
            }}
          >
            {value ? "휴대전화" : "이메일"}
          </Button>
        ))}
      </div>
    </fieldset>
  );
}

export function PhoneCode({
  request,
  onVerified,
  email = false,
}: {
  email?: boolean;
  request: UseMutationResult<
    string | null,
    Error,
    { phone: string; code?: string }
  >;
  onVerified: (proof: { phone: string; ticket: string }) => void;
}) {
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const timer = useVerificationTimer();
  const retry = useVerificationTimer();
  const pending = request.isPending;
  const valid = email
    ? z.string().email().safeParse(phone).success
    : /^010[0-9]{8}$/.test(phone);
  const expired = sent && timer.remainingSeconds === 0;
  const ready = sent && !expired && code.length === 6 && !pending;
  function send() {
    if (!valid || pending || retry.remainingSeconds) return;
    request.mutate(
      { phone },
      {
        onSuccess: () => {
          setSent(true);
          setCode("");
          timer.start(email ? 300 : 180);
          retry.start(60);
          request.reset();
        },
      },
    );
  }
  function confirm() {
    if (!ready) return;
    request.mutate(
      { phone, code },
      {
        onSuccess: (ticket) => {
          if (ticket) {
            request.reset();
            onVerified({ phone, ticket });
          }
        },
      },
    );
  }
  return (
    <div className={s.stack}>
      <div>
        <label className={s.label} htmlFor="sms-phone">
          {email ? "이메일" : "휴대폰 번호"}
        </label>
        <div className={s.row}>
          <Input
            id="sms-phone"
            className={s.input}
            type={email ? "email" : "tel"}
            autoComplete={email ? "email" : "tel-national"}
            placeholder={email ? "name@example.com" : "01012345678"}
            value={phone}
            disabled={pending}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                send();
              }
            }}
            onChange={(e) => {
              setPhone(
                email
                  ? e.target.value.trim()
                  : e.target.value.replace(/[^0-9]/g, "").slice(0, 11),
              );
              setSent(false);
              timer.stop();
              setCode("");
              request.reset();
            }}
          />
          <Button
            className={s.action}
            type="button"
            variant="secondary"
            disabled={pending || !valid || !!retry.remainingSeconds}
            onClick={send}
          >
            {retry.remainingSeconds
              ? "재발송 " + retry.remainingSeconds + "초"
              : sent
                ? "재발송"
                : "인증번호 받기"}
          </Button>
        </div>
        {!email && phone.length === 11 && !valid && (
          <p className={s.error} role="alert">
            010으로 시작하는 번호를 입력해 주세요.
          </p>
        )}
      </div>
      {sent && (
        <div>
          <div className={s.header}>
            <label className={s.label} htmlFor="sms-code">
              {email ? "이메일" : "문자"} 인증번호
            </label>
            <span
              role="timer"
              aria-label="인증번호 남은 시간"
              className={s.timer}
            >
              {formatVerificationTime(timer.remainingSeconds)}
            </span>
          </div>
          <div className={s.row}>
            <Input
              className={s.input}
              id="sms-code"
              autoComplete="one-time-code"
              inputMode="numeric"
              placeholder="6자리"
              value={code}
              disabled={pending || expired}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  confirm();
                }
              }}
              onChange={(e) => {
                setCode(e.target.value.replace(/[^0-9]/g, "").slice(0, 6));
                request.reset();
              }}
            />
            <Button
              type="button"
              className={s.action}
              disabled={!ready}
              onClick={confirm}
            >
              인증 확인
            </Button>
          </div>
          {expired && (
            <p className={s.error} role="alert">
              인증번호가 만료됐어요. 다시 받아 주세요.
            </p>
          )}
        </div>
      )}
      {pending && (
        <p role="status" className={s.hint}>
          처리 중…
        </p>
      )}
      {request.error && (
        <p className={s.error} role="alert">
          {request.error.message}
        </p>
      )}
    </div>
  );
}
