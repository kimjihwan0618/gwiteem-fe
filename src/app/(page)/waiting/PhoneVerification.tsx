import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { useWaitingPhone } from "./hooks";
import { s } from "./WaitingPanel.styles";

export function PhoneVerification({
  auth,
  changing,
  onChange,
}: {
  auth: ReturnType<typeof useWaitingPhone>;
  changing: boolean;
  onChange: (value: boolean) => void;
}) {
  const { status, request } = auth;
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  if (status.isError)
    return (
      <div role="alert">
        인증 상태를 확인하지 못했어요.{" "}
        <Button
          type="button"
          variant="secondary"
          onClick={() => status.refetch()}
        >
          다시 확인
        </Button>
      </div>
    );
  if (status.isPending) return <p role="status">인증 상태 확인 중…</p>;
  if (status.data && !changing)
    return (
      <div className={s.row}>
        <p role="status">휴대폰 인증 완료 · {status.data}</p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => onChange(true)}
        >
          번호 변경
        </Button>
      </div>
    );
  const pending = request.isPending;
  return (
    <div className={s.stack}>
      <p className={s.small}>
        문자와 카카오 알림톡은 같은 번호를 사용해요. 인증 문자는 실제로
        발송되며, 인증이 끝나면 계정에 번호가 바로 저장돼요.
      </p>
      <label className={s.label}>
        휴대폰 번호
        <Input
          type="tel"
          autoComplete="tel-national"
          placeholder="01012345678"
          value={phone}
          disabled={pending}
          onChange={(e) => {
            setPhone(e.target.value.replace(/\D/g, "").slice(0, 11));
            setSent(false);
            setCode("");
            request.reset();
          }}
        />
      </label>
      <Button
        type="button"
        variant="secondary"
        disabled={pending || !/^010\d{8}$/.test(phone)}
        onClick={() =>
          request.mutate(
            { phone },
            {
              onSuccess: () => {
                setSent(true);
                setCode("");
                request.reset();
              },
            },
          )
        }
      >
        {sent ? "인증번호 다시 받기" : "인증번호 받기"}
      </Button>
      {sent && (
        <>
          <label className={s.label}>
            문자 인증번호
            <Input
              autoComplete="one-time-code"
              inputMode="numeric"
              placeholder="6자리"
              value={code}
              disabled={pending}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
              }
            />
          </label>
          <p className={s.caption}>
            3분 안에 입력해 주세요. 재발송은 1분 후 가능해요.
          </p>
          <Button
            type="button"
            disabled={pending || code.length !== 6}
            onClick={() =>
              request.mutate(
                { phone, code },
                {
                  onSuccess: () => {
                    setPhone("");
                    setCode("");
                    setSent(false);
                    onChange(false);
                    request.reset();
                  },
                },
              )
            }
          >
            인증 확인
          </Button>
        </>
      )}
      {pending && <p role="status">처리 중…</p>}
      {request.error && <p role="alert">{request.error.message}</p>}
      {changing && (
        <Button
          type="button"
          variant="ghost"
          disabled={pending}
          onClick={() => {
            setPhone("");
            setCode("");
            setSent(false);
            request.reset();
            onChange(false);
          }}
        >
          기존 번호 유지
        </Button>
      )}
    </div>
  );
}
