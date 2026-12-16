import {
  releasePreview,
  useReleasePreview,
} from "@/app/(page)/hooks/use-release-preview";
import { PhoneCode } from "@/components/domain/auth/PhoneCode";
import { Button } from "@/components/ui/Button";
import { destination } from "@/app/(page)/type/account";
import type { useRecipient } from "./hooks";
import { s } from "./WaitingPanel.styles";

export function RecipientField({
  auth,
  changing,
  change,
  select,
  id,
}: {
  auth: ReturnType<typeof useRecipient>;
  changing: boolean;
  change: (v: boolean) => void;
  select: (id?: number) => void;
  id?: number;
}) {
  const { status, kind, request, address } = auth;
  const email = kind === "email";
  const label = email ? "이메일" : "휴대전화";
  const preparing = useReleasePreview();
  if (releasePreview)
    return (
      <Button type="button" variant="secondary" onClick={preparing}>
        {label} 인증
      </Button>
    );
  if (status.isPending) return <p role="status">수신처 확인 중…</p>;
  if (status.isError)
    return (
      <div role="alert" className={s.error}>
        {status.error.message}{" "}
        <Button
          type="button"
          variant="secondary"
          onClick={() => status.refetch()}
        >
          다시 확인
        </Button>
      </div>
    );
  const account = destination(status.data, kind);
  const choices = status.data.recipients.filter((r) => r.kind === kind);
  return (
    <div className={s.stack}>
      {!changing && (account || choices.length > 0) && (
        <label className={s.label}>
          받을 {label}
          <select
            className={s.select}
            value={address ? String(id ?? "default") : ""}
            onChange={(e) =>
              select(
                e.target.value === "default"
                  ? undefined
                  : Number(e.target.value),
              )
            }
          >
            {!address && (
              <option value="" disabled>
                인증한 수신처 선택
              </option>
            )}
            {account && <option value="default">계정 기본 · {account}</option>}
            {choices.map((item) => (
              <option key={item.id} value={item.id}>
                인증 완료 · {item.address}
              </option>
            ))}
          </select>
        </label>
      )}
      {!changing && address ? (
        <Button type="button" variant="secondary" onClick={() => change(true)}>
          다른 {label} 인증
        </Button>
      ) : (
        <>
          <p className={s.caption}>
            인증한 {label}는 기다림 수신처로 저장돼요. 계정 정보는 유지됩니다.
          </p>
          <PhoneCode
            email={email}
            request={request}
            onVerified={({ ticket }) => select(Number(ticket))}
          />
          {changing && (
            <Button
              type="button"
              variant="ghost"
              disabled={request.isPending}
              onClick={() => {
                request.reset();
                change(false);
              }}
            >
              취소
            </Button>
          )}
        </>
      )}
    </div>
  );
}
