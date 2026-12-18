import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  RotateCcw,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSurveys, useSurvey, useSurveyAction } from "../surveys/hooks";
import type { SurveyDetail } from "../surveys/type";
import { s } from "./styles";

const examples = [
  {
    title: "모처럼 비어 있는 주말, 어디서 보낼까요?",
    options: [
      "집에서 느긋하게 쉬기",
      "새로운 동네로 산책 가기",
      "친구와 맛있는 거 먹기",
    ],
    counts: [42, 31, 27],
  },
  {
    title: "친구와 약속을 잡을 때 나는?",
    options: ["코스까지 미리 정해요", "만나는 장소만 정해요"],
    counts: [37, 63],
  },
  {
    title: "오늘 산책길에 어울리는 소리는?",
    options: ["좋아하는 플레이리스트", "바람과 발걸음 소리"],
    counts: [56, 44],
  },
];

export function Thoughts() {
  const list = useSurveys("category=&q=&sort=popular&scope=all");
  const items = list.data?.pages[0]?.data.items.slice(0, 4) ?? [];
  const [index, pick] = useState<string | number>(0);
  const current = items.find((item) => item.slug === index) ?? items[0];
  const active = current
    ? items.indexOf(current)
    : typeof index === "number"
      ? index
      : 0;
  return (
    <section id="thoughts" className={s.section}>
      <div className={s.top}>
        <div>
          <span className={s.kicker}>
            <MessageCircle size={18} />
            속마음
          </span>
          <h2 className={s.title}>다른 사람들은 어떻게 생각할까요?</h2>
        </div>
        <Link className={s.more} href="/surveys">
          모두 보기 <ArrowRight size={16} />
        </Link>
      </div>
      {list.isPending ? (
        <div className={s.loading} role="status">
          질문을 불러오고 있어요…
        </div>
      ) : (
        <div className={s.columns}>
          {current ? (
            <Real key={current.slug} slug={current.slug} />
          ) : (
            <Vote key={active} sample={active} />
          )}
          <div className={s.list}>
            <h3 className={s.caption}>
              {current ? "인기 질문" : "속마음 체험 · 예시 질문"}
            </h3>
            {(current ? items : examples).map((item, i) => (
              <button
                key={i}
                type="button"
                className={s.item}
                aria-pressed={active === i}
                onClick={() => pick("slug" in item ? item.slug : i)}
              >
                <span className={s.number}>0{i + 1}</span>
                <span className={s.grow}>{item.title}</span>
                <ChevronRight size={17} />
              </button>
            ))}
            {list.isError && (
              <Button variant="ghost" onClick={() => list.refetch()}>
                실제 질문 다시 불러오기
              </Button>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Real({ slug }: { slug: string }) {
  const { data, isError, refetch } = useSurvey(slug, "");
  if (isError)
    return (
      <div className={s.loading}>
        <Button variant="secondary" onClick={() => refetch()}>
          질문 다시 불러오기
        </Button>
      </div>
    );
  return data ? (
    <Vote data={data} />
  ) : (
    <div className={s.loading} role="status">
      선택지를 불러오고 있어요…
    </div>
  );
}

function Vote({ data, sample = 0 }: { data?: SurveyDetail; sample?: number }) {
  const action = useSurveyAction(data?.slug ?? "");
  const [step, move] = useState(0);
  const [choices, choose] = useState<number[]>([]);
  const [exampleDone, finish] = useState(false);
  const result = action.data?.data ?? data;
  const answers = result?.my_answers ?? choices;
  const done = data ? !!result?.my_answers && !!result.results : exampleDone;
  const example = examples[sample];
  const q = data?.questions[step] ?? example;
  const length = data?.questions.length ?? 1;
  const last = step === length - 1;
  const selected = done ? answers[step] : choices[step];
  const counts = result?.results?.[step] ?? example.counts;
  const total = counts.reduce((sum, n) => sum + n, 0);
  return (
    <article className={s.poll}>
      <div className={s.inline}>
        <span className={s.tag}>
          {data
            ? data.is_demo
              ? "예시 콘텐츠"
              : data.category_label
            : "체험용 · 예시 결과"}
        </span>
        <span className={s.caption}>
          {data && data.participant_count + "명 참여 · "}
          {step + 1} / {length}
        </span>
      </div>
      <div key={step} className={s.enter}>
        <h3 className={s.question}>{q.title}</h3>
        <div className={s.stack}>
          {q.options.map((opt, i) => {
            const pct = total
              ? Math.round(((counts[i] ?? 0) / total) * 100)
              : 0;
            return (
              <button
                type="button"
                className={s.option}
                key={i}
                aria-pressed={selected === i}
                disabled={done || action.isPending}
                onClick={() => {
                  const next = choices.slice();
                  next[step] = i;
                  choose(next);
                }}
              >
                {done && (
                  <span className={s.bar} style={{ width: pct + "%" }} />
                )}
                <span className={s.optLabel}>
                  {selected === i && <Check size={17} />}
                  {opt}
                </span>
                {done && <strong className={s.percent}>{pct}%</strong>}
              </button>
            );
          })}
        </div>
      </div>
      {action.error && (
        <p role="alert" className={s.error}>
          {action.error.message}
        </p>
      )}
      <div className={s.inline}>
        {step > 0 ? (
          <Button
            variant="ghost"
            disabled={action.isPending}
            onClick={() => move(step - 1)}
          >
            이전
          </Button>
        ) : data ? (
          <Link className={s.more} href={`/surveys/${data.slug}`}>
            질문 상세
          </Link>
        ) : (
          <span className={s.caption}>저장되지 않는 예시예요.</span>
        )}
        {!last ? (
          <Button
            disabled={selected === undefined}
            onClick={() => move(step + 1)}
          >
            다음 <ArrowRight size={16} />
          </Button>
        ) : done ? (
          data ? (
            <Link className={s.more} href="/surveys">
              다른 질문 보기 <ArrowRight size={16} />
            </Link>
          ) : (
            <Button
              variant="secondary"
              onClick={() => {
                finish(false);
                choose([]);
              }}
            >
              <RotateCcw size={15} />
              다시 하기
            </Button>
          )
        ) : (
          <Button
            isPending={action.isPending}
            loadingText="제출 중…"
            disabled={selected === undefined}
            onClick={() => {
              if (data)
                action.mutate(
                  { kind: "responses", answers: choices },
                  { onSuccess: () => move(0) },
                );
              else finish(true);
            }}
          >
            {data ? "제출하고 결과 보기" : "결과 보기"}
          </Button>
        )}
      </div>
    </article>
  );
}
