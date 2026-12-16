import {
  releasePreview,
  useReleasePreview,
} from "@/app/(page)/hooks/use-release-preview";
import { useState } from "react";
import { useRecipient } from "./hooks";
import { RecipientField } from "./RecipientField";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Info } from "lucide-react";
import {
  day,
  districts,
  regions,
  seoul,
  kinds,
  sources,
  frequency,
  notificationStatus,
  intervals,
  summary,
  type Rule,
} from "./model";
import { s } from "./WaitingPanel.styles";

export function WaitingForm({
  draft,
  now,
  onCancel,
  onSave,
}: {
  draft: Rule;
  now: number;
  onCancel: () => void;
  onSave: (rule: Rule) => void;
}) {
  const [today] = useState(() => day(Date.now()));
  const [r, set] = useState(draft);
  const [receive, next] = useState(false);
  const preparing = useReleasePreview();
  const auth = useRecipient(r, receive && !releasePreview);
  const [changing, change] = useState(false);
  const blocked =
    receive &&
    (!auth.address ||
      auth.status.isError ||
      changing ||
      auth.request.isPending);
  function select(
    label: string,
    key:
      | "area"
      | "category"
      | "fee"
      | "when"
      | "place"
      | "level"
      | "days"
      | "channel",
    options: string[],
  ) {
    return (
      <label className={s.label}>
        {label}
        <select
          className={s.select}
          value={r[key]}
          disabled={key === "channel" && auth.request.isPending}
          onChange={(e) => {
            if (key === "channel") {
              change(false);
              auth.request.reset();
              const channel = e.target.value;
              set({
                ...r,
                channel,
                recipientId:
                  (channel === "이메일") === (r.channel === "이메일")
                    ? r.recipientId
                    : undefined,
              });
              return;
            }
            set({ ...r, [key]: e.target.value });
          }}
        >
          {options.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    );
  }
  const reservation = r.kind === kinds[0];
  const crowd = r.kind === kinds[2];
  const source = sources[r.kind];
  return (
    <Card className={s.editor}>
      <div className={s.row}>
        <h2 className={s.title}>
          {r.kind} · {receive ? "수신 설정" : "조건 설정"}
        </h2>
        <Button variant="ghost" onClick={onCancel}>
          취소
        </Button>
      </div>
      {draft.id && !receive && <SavedSettings r={draft} now={now} />}
      <details className={s.source}>
        <summary className={s.info}>
          <Info size={16} aria-hidden="true" />
          {source.name} · {source.cycle}
        </summary>
        <p>{source.note}</p>
        <a
          className={s.infoLink}
          href={source.url}
          target="_blank"
          rel="noreferrer"
        >
          서울 열린데이터광장 원문 보기 ↗
        </a>
      </details>
      <form
        noValidate={releasePreview && receive}
        className={s.stack}
        onSubmit={(e) => {
          e.preventDefault();
          if (receive && releasePreview) return preparing();
          if (blocked) return;
          if (receive) onSave(r);
          else next(true);
        }}
      >
        <div className={s.fields} key={String(receive)}>
          {!receive && (
            <div className={s.label}>
              <label htmlFor="waiting-region">지역 (시·도)</label>
              <select
                id="waiting-region"
                className={s.select}
                defaultValue={r.region}
                aria-describedby="waiting-region-note"
              >
                {regions.map((region) => (
                  <option key={region} disabled={region !== seoul}>
                    {region}
                  </option>
                ))}
              </select>
              <p id="waiting-region-note" className={s.caption}>
                현재는 서울특별시만 선택할 수 있어요.
              </p>
            </div>
          )}
          {receive ? (
            <>
              {select("수신 방법", "channel", [
                "이메일",
                "문자",
                "카카오 알림톡",
              ])}
              <RecipientField
                key={auth.kind}
                auth={auth}
                changing={changing}
                change={change}
                id={r.recipientId}
                select={(recipientId) => {
                  set({ ...r, recipientId });
                  change(false);
                  auth.request.reset();
                }}
              />
              {r.channel === "카카오 알림톡" && (
                <p className={s.caption}>
                  알림톡은 카카오 심사를 통과한 안내만 보낼 수 있어요. 현재는
                  설정 미리보기만 가능해요.
                </p>
              )}
              {crowd && (
                <>
                  <label className={s.label}>
                    반복
                    <select
                      className={s.select}
                      value={r.once ? "once" : "repeat"}
                      onChange={(e) =>
                        set({ ...r, once: e.target.value === "once" })
                      }
                    >
                      <option value="repeat">계속 받기</option>
                      <option value="once">한 번만 받고 끄기</option>
                    </select>
                  </label>
                  {!r.once && (
                    <label className={s.label}>
                      하루 최대 알림 횟수
                      <select
                        className={s.select}
                        value={r.limit}
                        onChange={(e) =>
                          set({ ...r, limit: Number(e.target.value) })
                        }
                      >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map(
                          (n) => (
                            <option key={n} value={n}>
                              {n}회
                            </option>
                          ),
                        )}
                      </select>
                    </label>
                  )}
                  {!r.once && r.limit > 1 && (
                    <div className={s.label}>
                      <label htmlFor="waiting-interval">최소 재알림 간격</label>
                      <select
                        id="waiting-interval"
                        aria-describedby="interval-note"
                        className={s.select}
                        value={r.interval}
                        onChange={(e) =>
                          set({
                            ...r,
                            interval: intervals[e.target.selectedIndex],
                          })
                        }
                      >
                        {intervals.map((n) => (
                          <option key={n} value={n}>
                            {n}분
                          </option>
                        ))}
                      </select>
                      <p id="interval-note" className={s.caption}>
                        마지막 알림에서 {r.interval}분 이상 지나고, 혼잡도가
                        조건을 벗어났다가 다시 맞을 때만 알려드려요.
                      </p>
                    </div>
                  )}
                </>
              )}
              <label className={s.label}>
                종료일 (선택)
                <Input
                  type="date"
                  min={today}
                  value={r.until}
                  onChange={(e) => set({ ...r, until: e.target.value })}
                />
              </label>
              <p className={s.preview}>
                {summary(r)}
                <br />
                {r.channel} · {frequency(r)} ·{" "}
                {r.until ? r.until + "까지" : "종료일 없음"}
              </p>
            </>
          ) : r.kind === kinds[2] ? (
            <>
              {select("장소", "place", [
                "서울숲",
                "강남역",
                "홍대입구역",
                "광화문·덕수궁",
                "여의도 한강공원",
              ])}
              {select("원하는 혼잡도", "level", [
                "여유",
                "보통",
                "약간 붐빔",
                "붐빔",
              ])}
              {select("알림 요일", "days", [
                "매일",
                "평일",
                "주말",
                "월요일",
                "화요일",
                "수요일",
                "목요일",
                "금요일",
                "토요일",
                "일요일",
              ])}
              <div className={s.pair}>
                <label className={s.label}>
                  시작 시간
                  <Input
                    required
                    type="time"
                    value={r.start}
                    onChange={(e) => set({ ...r, start: e.target.value })}
                  />
                </label>
                <label className={s.label}>
                  종료 시간
                  <Input
                    required
                    type="time"
                    value={r.end}
                    onChange={(e) => set({ ...r, end: e.target.value })}
                  />
                </label>
              </div>
              {r.start >= r.end && (
                <p role="alert" className={s.error}>
                  종료 시간은 시작 시간보다 늦어야 해요.
                </p>
              )}
            </>
          ) : (
            <>
              {select("자치구", "area", districts)}
              {select(
                reservation ? "시설 종류" : "행사 종류",
                "category",
                reservation
                  ? ["체육시설", "시설대관", "교육", "문화행사"]
                  : ["전체", "전시", "축제", "공연", "연극", "클래식"],
              )}
              <label className={s.label}>
                키워드 (선택)
                <Input
                  maxLength={40}
                  placeholder={reservation ? "예: 테니스장" : "예: 일러스트"}
                  value={r.keyword}
                  onChange={(e) => set({ ...r, keyword: e.target.value })}
                />
              </label>
              {reservation
                ? select("알림 시점", "when", [
                    "새 공고 발견 시",
                    "접수 1일 전",
                    "접수 1시간 전",
                    "접수 30분 전",
                  ])
                : select("이용 요금", "fee", ["전체", "무료만", "유료만"])}
            </>
          )}
        </div>
        <div className={s.bottom}>
          <Button
            variant="secondary"
            disabled={auth.request.isPending}
            onClick={() => (receive ? next(false) : onCancel())}
          >
            이전
          </Button>
          <Button
            type="submit"
            disabled={
              !(releasePreview && receive) &&
              (blocked || (r.kind === kinds[2] && r.start >= r.end))
            }
          >
            {receive ? (r.id ? "변경 저장" : "기다림 등록") : "수신 설정으로"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function SavedSettings({ r, now }: { r: Rule; now: number }) {
  const { count, crowd, limit, reached, remaining, active } =
    notificationStatus(r, now);
  return (
    <div className={s.preview}>
      <strong>현재 설정</strong>
      <h3 className={s.summary}>{summary(r)}</h3>
      <p className={s.small}>
        {r.channel} · {frequency(r)} {r.until && "· " + r.until + "까지"}
      </p>
      {crowd && !r.once && (
        <p className={s.caption}>
          오늘 {count} / {limit}회{" "}
          {reached
            ? "· 한도 도달"
            : active && remaining > 0
              ? "· " + remaining + "분 후 재알림 가능"
              : ""}
        </p>
      )}
      {!crowd && reached && (
        <p className={s.caption}>오늘 모아보기 발송 완료</p>
      )}
    </div>
  );
}
