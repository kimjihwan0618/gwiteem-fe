"use client";
import {
  releasePreview,
  useReleasePreview,
} from "@/app/(page)/hooks/use-release-preview";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  CalendarDays,
  Images,
  UsersRound,
  ChevronRight,
  Bell,
} from "lucide-react";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { BrandLoading } from "@/components/ui/BrandLoading";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/ToastProvider";
import { refreshStyles } from "@/components/domain/choices/ChoiceHub/Refresh.styles";
import { choiceHubStyles } from "@/components/domain/choices/ChoiceHub/styles";
import { useAccount } from "@/app/(page)/hooks/use-account";
import { destination } from "@/app/(page)/type/account";
import { WaitingForm } from "./WaitingForm";
import {
  day,
  example,
  notificationStatus,
  initial,
  kinds,
  pathFor,
  rulesSchema,
  summary,
  type Rule,
} from "./model";
import { s } from "./WaitingPanel.styles";

const icons = [CalendarDays, Images, UsersRound];
const hints = [
  "새 공고와 접수 시작 시간",
  "관심 지역의 새 행사",
  "원하는 요일과 혼잡도",
];
export function WaitingPanel({
  profile = false,
  selected,
}: {
  selected?: Rule["kind"];
  profile?: boolean;
}) {
  const { user, isReady } = useAuth();
  if (!isReady) return <BrandLoading />;
  if (!user)
    return profile ? null : (
      <section className={s.empty}>
        <Bell />
        <h1 className={choiceHubStyles.pageHeading}>기다림</h1>
        <p className={s.small}>
          로그인하고 원하는 예약, 행사, 혼잡도 알림을 설정해 보세요.
        </p>
        <Link
          className={buttonVariants()}
          href={{
            pathname: "/login",
            query: { next: selected ? pathFor(selected) : "/waiting" },
          }}
        >
          로그인
        </Link>
      </section>
    );
  return (
    <List
      key={user.id}
      storageKey={"gwiteem:waiting:v2:" + user.id}
      selected={selected}
      profile={profile}
    />
  );
}
function List({
  storageKey,
  profile,
  selected,
}: {
  selected?: Rule["kind"];
  storageKey: string;
  profile: boolean;
}) {
  const toast = useToast();
  const preparing = useReleasePreview();
  const [rules, setRules] = useState<Rule[]>();
  const [now, clock] = useState(0);
  const router = useRouter();
  const [target, remove] = useState<Rule>();
  useEffect(() => {
    function load() {
      const time = Date.now();
      clock(time);
      try {
        const saved = localStorage.getItem(storageKey);
        let items: Rule[];
        if (saved === null) {
          const old = localStorage.getItem(storageKey.replace(":v2:", ":v1:"));
          const previous = old ? rulesSchema.parse(JSON.parse(old)) : [];
          items = example(time).map(
            (seed) =>
              previous.find(
                (r) => r.kind === seed.kind && !r.id.startsWith("example"),
              ) ??
              previous.find((r) => r.kind === seed.kind) ??
              seed,
          );
        } else items = rulesSchema.parse(JSON.parse(saved));
        setRules(items);
        if (!releasePreview && saved === null)
          localStorage.setItem(storageKey, JSON.stringify(items));
      } catch {
        setRules([]);
        toast.error(
          "기다림을 불러오지 못했어요. 브라우저 저장 설정을 확인해 주세요.",
        );
      }
    }
    load();
    const timer = setInterval(() => clock(Date.now()), 30000);
    window.addEventListener("storage", load);
    return () => {
      clearInterval(timer);
      window.removeEventListener("storage", load);
    };
  }, [storageKey, toast]);
  const { status } = useAccount(!releasePreview && !profile && !selected);
  const allowed = (r: Rule) =>
    releasePreview ||
    (!status.isError &&
      !!destination(
        status.data,
        r.channel === "이메일" ? "email" : "phone",
        r.recipientId,
      ));
  if (!rules) return <BrandLoading />;
  function save(items: Rule[], message: string) {
    if (releasePreview) return preparing();
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      toast.error("저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.");
      return;
    }
    setRules(items);
    if (selected) router.replace("/waiting");
    remove(undefined);
    toast.success(message);
  }
  const draft = selected
    ? (rules.find((r) => r.kind === selected) ?? {
        ...initial,
        kind: selected,
        category: selected === kinds[1] ? "전체" : initial.category,
      })
    : undefined;
  if (profile) return <History rules={rules} />;
  const today = day(now);
  const expired = (r: Rule) => !!r.until && r.until < today;
  return (
    <section className={s.section}>
      <div className={s.row}>
        <div>
          <p className={refreshStyles.eyebrow}>기다림</p>
          <h1 className={choiceHubStyles.pageHeading}>
            {draft
              ? draft.kind + (draft.id ? " 수정" : " 등록")
              : "어떤 소식을 기다리세요?"}
          </h1>
        </div>
        <p className={s.caption}>
          {releasePreview
            ? "미리보기 · 기다림 등록과 알림 발송은 준비 중이에요."
            : "미리보기 · 이 브라우저에만 저장되며 실제 알림은 발송되지 않아요."}
        </p>
      </div>
      {draft ? (
        <WaitingForm
          draft={draft}
          now={now}
          onCancel={() => router.replace("/waiting")}
          onSave={(r) =>
            save(
              kinds.flatMap((kind) =>
                kind === r.kind
                  ? [{ ...r, id: r.id || kind }]
                  : rules.filter((item) => item.kind === kind),
              ),
              r.id ? "기다림을 수정했어요." : "기다림을 등록했어요.",
            )
          }
        />
      ) : (
        <>
          <h2 className={s.title}>
            내 기다림 {rules.length} / {kinds.length}{" "}
            <span className={s.small}>
              · 종류별 1개씩 · 활성{" "}
              {
                rules.filter((r) => r.active && allowed(r) && !expired(r))
                  .length
              }
            </span>
          </h2>
          <div className={s.cards}>
            {kinds.map((kind, i) => {
              const Icon = icons[i];
              const r = rules.find((item) => item.kind === kind);
              const heading = (
                <div>
                  <h3 className={s.name}>{kind}</h3>
                  <p className={s.small}>{hints[i]}</p>
                </div>
              );
              const icon = (
                <span className={s.icons[i]}>
                  <Icon size={30} />
                </span>
              );
              if (!r)
                return (
                  <Card key={kind} className={s.card}>
                    <div className={s.row}>
                      {icon}
                      <span className={s.caption}>미등록</span>
                    </div>
                    {heading}
                    <div className={s.bottom}>
                      <Link
                        href={pathFor(kind)}
                        className={buttonVariants({
                          variant: "secondary",
                          size: "sm",
                        })}
                      >
                        기다림 등록
                        <ChevronRight size={16} />
                      </Link>
                    </div>
                  </Card>
                );
              const {
                crowd,
                reached,
                remaining,
                active: enabled,
              } = notificationStatus(r, now);
              const active = enabled && allowed(r);
              const update = (item: Rule, msg: string) =>
                save(
                  rules.map((x) => (x.id === r.id ? item : x)),
                  msg,
                );
              return (
                <Card key={kind} className={s.card}>
                  <div className={s.row}>
                    {icon}
                    <button
                      className={s.toggle}
                      role="switch"
                      aria-checked={active}
                      aria-label={r.kind + " 알림"}
                      disabled={!releasePreview && expired(r)}
                      onClick={() =>
                        !allowed(r)
                          ? router.push(pathFor(r.kind))
                          : update(
                              { ...r, active: !active },
                              active ? "알림을 껐어요." : "알림을 켰어요.",
                            )
                      }
                    >
                      {expired(r)
                        ? "기간 종료"
                        : !allowed(r)
                          ? status.isPending
                            ? "확인 중"
                            : "수신처 인증"
                          : active
                            ? "ON"
                            : "OFF"}
                      <span className={s.track}>
                        <span className={s.dot} />
                      </span>
                    </button>
                  </div>
                  {heading}{" "}
                  <div className={s.bottom}>
                    <Button
                      size="sm"
                      variant="secondary"
                      disabled={
                        !releasePreview && (!active || reached || remaining > 0)
                      }
                      onClick={() =>
                        update(
                          {
                            ...r,
                            active: !(crowd && r.once),
                            history: [
                              {
                                at: Date.now(),
                                message: summary(r),
                                channel: r.channel,
                              },
                              ...r.history,
                            ],
                          },
                          "예시 알림을 내역에 추가했어요.",
                        )
                      }
                    >
                      예시 알림 받기
                    </Button>
                    <div className={s.actions}>
                      <Link
                        className={buttonVariants({
                          size: "sm",
                          variant: "ghost",
                        })}
                        href={pathFor(r.kind)}
                      >
                        상세 설정
                      </Link>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          releasePreview ? preparing() : remove(r)
                        }
                      >
                        삭제
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
      <ConfirmDialog
        isOpen={!!target}
        title="기다림을 삭제할까요?"
        description="이 기다림의 설정과 알림 내역이 함께 삭제돼요."
        destructive
        confirmLabel="삭제"
        onClose={() => remove(undefined)}
        onConfirm={() =>
          save(
            rules.filter((r) => r.id !== target?.id),
            "기다림을 삭제했어요.",
          )
        }
      />
    </section>
  );
}

function History({ rules }: { rules: Rule[] }) {
  const entries = rules
    .flatMap((r) => r.history.map((h) => ({ ...h, kind: r.kind })))
    .sort((a, b) => b.at - a.at);
  return (
    <section className={s.section}>
      <div className={s.row}>
        <h2 className={s.title}>받은 알림 {entries.length}건</h2>
        <span className={s.caption}>미리보기 · 예시 알림</span>
      </div>
      {entries.length ? (
        <Card padding="none">
          <ol className={s.history}>
            {entries.map((h) => {
              const i = kinds.indexOf(h.kind);
              const Icon = icons[i];
              return (
                <li key={h.kind + h.at} className={s.entry}>
                  <span className={s.icons[i]}>
                    <Icon size={24} />
                  </span>
                  <div className={s.body}>
                    <div className={s.row}>
                      <span className={s.small}>
                        {h.kind} · {h.channel}
                      </span>
                      <time
                        className={s.caption}
                        dateTime={new Date(h.at).toISOString()}
                      >
                        {new Date(h.at).toLocaleString("ko-KR")}
                      </time>
                    </div>
                    <p className={s.summary}>{h.message}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Card>
      ) : (
        <p className={s.empty}>아직 받은 알림이 없어요.</p>
      )}
    </section>
  );
}
