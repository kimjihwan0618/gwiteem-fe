"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { choiceHubStyles as layout } from "@/components/domain/choices/ChoiceHub/styles";
import { CategoryCover } from "@/components/domain/surveys/CategoryCover";
import { AppHeader } from "@/components/layout/AppHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { ArrowLeft, Check, Link2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { option, styles } from "./Survey.styles";
import {
  useSurvey,
  useSurveyAction,
  useSurveyGuestMigration,
  useDeleteSurvey,
} from "./hooks";
import type { SurveyDetail } from "./type";
export default function SurveyPage({ slug }: { slug: string }) {
  return (
    <Suspense fallback={<BrandLoading />}>
      <Content slug={slug} />
    </Suspense>
  );
}
function Content({ slug }: { slug: string }) {
  useSurveyGuestMigration();
  const params = useSearchParams();
  const compare = params.get("compare") ?? "";
  const query = useSurvey(slug, "");
  return (
    <div className={layout.root}>
      <AppHeader />
      <main className={styles.detail}>
        <Link href="/surveys" className={styles.back}>
          <ArrowLeft size={16} />
          속마음으로
        </Link>
        {query.isPending ? (
          <BrandLoading />
        ) : query.isError ? (
          <div className={styles.state}>
            <p>{query.error.message}</p>
            <Button onClick={() => void query.refetch()}>다시 시도</Button>
          </div>
        ) : (
          <Detail
            key={`${slug}-${compare}-${params.get("view")}`}
            data={query.data}
            isParticipationLink={
              params.get("view") === "participate" || !!compare
            }
          />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
function Detail({
  data,
  isParticipationLink,
}: {
  data: SurveyDetail;
  isParticipationLink: boolean;
}) {
  const action = useSurveyAction(data.slug);
  const deletion = useDeleteSurvey(data.slug);
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const toast = useToast();
  const [participating, setParticipating] = useState(
    isParticipationLink || data.visibility === "unlisted" || !data.my_answers,
  );
  const [fallback, setFallback] = useState("");
  async function copy() {
    const url = new URL(`/surveys/${data.slug}`, window.location.origin);
    url.searchParams.set("view", "participate");
    try {
      await navigator.clipboard.writeText(url.toString());
      toast.success("링크를 복사했어요.");
      setFallback("");
    } catch {
      setFallback(url.toString());
      toast.info("아래 링크를 직접 복사해 주세요.");
    }
  }
  return (
    <div className={styles.stack}>
      <CategoryCover category={data.category} />
      <div className={styles.row}>
        {data.is_demo && <span className={styles.badge}>예시 콘텐츠</span>}
        <span className={styles.small}>
          {data.question_count}문항 · {data.participant_count}명 참여 ·{" "}
          {data.visibility === "public" ? "전체 공개" : "링크 공개"}
        </span>
      </div>
      <h1 className={styles.heading}>{data.title}</h1>
      {data.is_author && (
        <div className={styles.actions}>
          <Button variant="danger" onClick={() => setDeleting(true)}>
            질문 삭제
          </Button>
        </div>
      )}
      <ConfirmDialog
        isOpen={deleting}
        title="질문을 삭제할까요?"
        description="질문과 참여 답변이 함께 삭제되며 복구할 수 없어요."
        confirmLabel="질문 삭제"
        destructive
        isPending={deletion.isPending}
        onClose={() => setDeleting(false)}
        onConfirm={() =>
          deletion.mutate(undefined, {
            onSuccess: (response) => {
              toast.success(response.message);
              router.replace("/surveys");
            },
            onError: (error) => toast.error(error.message),
          })
        }
      />
      <p className={styles.muted}>{data.description}</p>
      {(participating || !data.my_answers) && (
        <Button variant="secondary" onClick={() => void copy()}>
          <Link2 size={16} />
          질문 공유하기
        </Button>
      )}
      {fallback && (
        <label className={styles.field}>
          <span className={styles.label}>공유 링크</span>
          <Input readOnly value={fallback} onFocus={(e) => e.target.select()} />
        </label>
      )}
      {participating && (
        <Participation
          key={JSON.stringify(data.my_answers)}
          data={data}
          isPending={action.isPending}
          onCancel={data.my_answers ? () => setParticipating(false) : undefined}
          onSubmit={(answers) =>
            action.mutate(
              { kind: "responses", answers },
              {
                onSuccess: (r) => {
                  toast.success(r.message);
                  setParticipating(false);
                  setFallback("");
                },
                onError: (e) => toast.error(e.message),
              },
            )
          }
        />
      )}
      {data.is_author && !data.my_answers && data.results && (
        <Button
          variant="ghost"
          onClick={() => setParticipating((value) => !value)}
        >
          {participating ? "참여 결과 보기" : "질문에 참여하기"}
        </Button>
      )}
      {!participating && data.my_answers && (
        <section className={styles.notice}>
          <h2 className={styles.title}>속마음을 남겼어요!</h2>
          <div className={styles.actions}>
            <Button variant="secondary" onClick={() => void copy()}>
              <Link2 size={16} />
              질문 공유하기
            </Button>
          </div>
        </section>
      )}
      {!participating && data.results && (
        <section className={styles.section}>
          <h2 className={styles.title}>사람들의 생각</h2>
          <p className={styles.muted}>
            이 질문 묶음에 참여한 {data.participant_count}명의 응답이에요.
          </p>
          {data.questions.map((q, i) => (
            <div className={styles.question} key={i}>
              <h3 className={styles.label}>
                {i + 1}. {q.title}
              </h3>
              {q.options.map((label, j) => {
                const count = data.results?.[i]?.[j] ?? 0;
                const percent = data.participant_count
                  ? Math.round((count / data.participant_count) * 100)
                  : 0;
                return (
                  <div key={j}>
                    <div className={styles.resultRow}>
                      <span>
                        {label} {data.my_answers?.[i] === j && "✓ 내 선택"}
                      </span>
                      <span>
                        {count}명 · {percent}%
                      </span>
                    </div>
                    <progress
                      aria-label={`${label} 응답 비율`}
                      className={styles.resultBar}
                      max={100}
                      value={percent}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
function Participation({
  data,
  isPending,
  onSubmit,
  onCancel,
}: {
  data: SurveyDetail;
  isPending: boolean;
  onSubmit: (answers: number[]) => void;
  onCancel?: () => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    data.my_answers ?? data.questions.map(() => null),
  );
  const [step, setStep] = useState(0);
  const q = data.questions[step];
  const complete = answers.every((a) => a !== null);
  return (
    <section className={styles.question}>
      <div className={styles.between}>
        <h2 className={styles.label}>내 속마음 고르기</h2>
        <span className={styles.small}>
          {step + 1} / {data.question_count}
        </span>
      </div>
      <progress
        className={styles.progress}
        max={data.question_count}
        value={step + 1}
        aria-label="질문 진행률"
      />
      <h3 className={styles.title}>{q.title}</h3>
      {q.options.map((label, i) => (
        <button
          key={i}
          type="button"
          disabled={isPending}
          className={option({ selected: answers[step] === i })}
          aria-pressed={answers[step] === i}
          onClick={() =>
            setAnswers((values) => values.map((v, at) => (at === step ? i : v)))
          }
        >
          {label}
          {answers[step] === i && <Check size={18} />}
        </button>
      ))}
      <div className={styles.between}>
        <Button
          variant="ghost"
          disabled={step === 0 || isPending}
          onClick={() => setStep((s) => s - 1)}
        >
          이전
        </Button>
        {step < data.question_count - 1 ? (
          <Button
            disabled={answers[step] === null || isPending}
            onClick={() => setStep((s) => s + 1)}
          >
            다음
          </Button>
        ) : (
          <Button
            disabled={!complete}
            isPending={isPending}
            loadingText="응답 저장 중…"
            onClick={() => {
              if (complete)
                onSubmit(answers.filter((a): a is number => a !== null));
            }}
          >
            응답 제출하고 결과 보기
          </Button>
        )}
      </div>
      {onCancel && (
        <Button variant="ghost" disabled={isPending} onClick={onCancel}>
          수정 취소
        </Button>
      )}
    </section>
  );
}
