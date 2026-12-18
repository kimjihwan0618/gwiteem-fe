"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  PencilLine,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Globe2,
  Link2,
  Plus,
  Trash2,
} from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/ToastProvider";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import {
  CategoryCover,
  categoryThemeKey,
} from "@/components/domain/surveys/CategoryCover";
import { SurveyCategory, SurveyCategoryBadge } from "./SurveyCategory";
import { categoryStyles } from "./SurveyCategory.styles";
import { useChoiceCategories } from "../hooks/use-choice-categories";
import { choiceHubStyles as layout } from "@/components/domain/choices/ChoiceHub/styles";
import { styles, option, chip } from "./Survey.styles";
import { wizard } from "./SurveyEditor.styles";
import { SurveyAiDraft } from "./SurveyAiDraft";
import { useCreateSurvey } from "./hooks";
import { questionSchema, surveyCreateSchema, type SurveyCreate } from "./type";

const steps = ["카테고리", "제목", "소개", "공개 범위", "문항", "확인"];
const draftKey = "survey-editor-draft";
const draftSchema = z.object({
  form: z.object({
    category: z.string(),
    title: z.string(),
    description: z.string(),
    visibility: z.enum(["public", "unlisted"]),
    questions: z
      .array(
        z.object({
          title: z.string(),
          options: z.array(z.string()).min(2).max(4),
        }),
      )
      .min(1)
      .max(12),
  }),
  step: z.number().int().min(0).max(5),
  current: z.number().int().min(0),
});
const headings = [
  "어떤 이야기를 나눌까요?",
  "제목을 지어주세요",
  "소개를 적어주세요",
  "누구와 나눌까요?",
  "무엇이 궁금한가요?",
  "게시할 준비가 됐나요?",
];

export default function SurveyEditor() {
  const { user, isReady } = useAuth();
  const categories = useChoiceCategories();
  const create = useCreateSurvey();
  const toast = useToast();
  const router = useRouter();
  const [form, setForm] = useState<SurveyCreate>({
    category: "",
    title: "",
    description: "",
    visibility: "public",
    questions: [{ title: "", options: ["", ""] }],
  });
  const [step, setStep] = useState(0);
  const [creationMode, setCreationMode] = useState<"ai" | "manual" | null>(
    null,
  );
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = create.isPending || create.isSuccess;
  const q = form.questions[current];
  const [restored, setRestored] = useState(false);
  useEffect(() => {
    let active = true;
    void Promise.resolve().then(() => {
      if (!active) return;
      try {
        const raw = sessionStorage.getItem(draftKey);
        const draft = draftSchema.safeParse(raw ? JSON.parse(raw) : null);
        if (draft.success) {
          setForm(draft.data.form);
          setStep(draft.data.step);
          setCurrent(
            Math.min(draft.data.current, draft.data.form.questions.length - 1),
          );
        }
      } catch {
        /* 저장소를 사용할 수 없어도 작성은 계속한다. */
      }
      setRestored(true);
    });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!restored) return;
    if (create.isSuccess) return;
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ form, step, current }));
    } catch {
      /* 현재 화면의 입력은 유지한다. */
    }
  }, [form, step, current, create.isSuccess, restored]);
  useEffect(() => {
    heading.current?.focus();
  }, [step, current]);
  function move(to: number) {
    setError("");
    setStep(to);
  }
  function updateQuestion(title: string) {
    setForm((f) => ({
      ...f,
      questions: f.questions.map((item, i) =>
        i === current ? { ...item, title } : item,
      ),
    }));
  }
  function updateOptions(options: string[]) {
    setForm((f) => ({
      ...f,
      questions: f.questions.map((item, i) =>
        i === current ? { ...item, options } : item,
      ),
    }));
  }
  function validateQuestion() {
    const parsed = questionSchema.safeParse(q);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "문항을 확인해 주세요.");
      return false;
    }
    setError("");
    return true;
  }
  function next() {
    if (
      step === 0 &&
      !categories.data?.some((c) => c.enabled && c.code === form.category)
    ) {
      setError("카테고리를 선택해 주세요.");
      return;
    }
    if (
      step === 1 &&
      !surveyCreateSchema.shape.title.safeParse(form.title).success
    ) {
      setError("제목을 2자 이상 작성해 주세요.");
      return;
    }
    if (step === 4) {
      if (!validateQuestion()) return;
      const invalid = form.questions.findIndex(
        (item) => !questionSchema.safeParse(item).success,
      );
      if (invalid >= 0) {
        setCurrent(invalid);
        setError("이 문항을 완성해 주세요.");
        return;
      }
    }
    move(step + 1);
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (step === 1 && creationMode !== "manual") return;
    if (step < 5) {
      next();
      return;
    }
    const parsed = surveyCreateSchema.safeParse(form);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "입력을 확인해 주세요.");
      return;
    }
    setError("");
    create.mutate(parsed.data, {
      onSuccess: (r) => {
        try {
          sessionStorage.removeItem(draftKey);
        } catch {
          /* 게시 결과 이동을 유지한다. */
        }
        toast.success(r.message);
        router.push(`/surveys/${r.data.slug}`);
      },
      onError: (e) => {
        setError(e.message);
        toast.error(e.message);
      },
    });
  }
  return (
    <div className={layout.root}>
      <AppHeader />
      <main className={wizard.main}>
        <Link href="/surveys" className={styles.back}>
          <ArrowLeft size={16} />
          속마음
        </Link>
        {!isReady || !restored || categories.isPending ? (
          <BrandLoading />
        ) : !user ? (
          <div className={styles.state}>
            <p>로그인이 필요해요.</p>
            <Link href="/login?next=%2Fquestions%2Fnew" className={styles.link}>
              로그인
            </Link>
          </div>
        ) : categories.isError ? (
          <div className={styles.state}>
            카테고리를 불러오지 못했어요.
            <Button onClick={() => void categories.refetch()}>다시 시도</Button>
          </div>
        ) : (
          <form onSubmit={submit} className={wizard.form}>
            <div className={styles.between}>
              <SurveyCategoryBadge
                category={form.category}
                label={
                  categories.data?.find((item) => item.code === form.category)
                    ?.label
                }
              />
              <span className={styles.small}>
                {step + 1} / {steps.length} · {steps[step]}
              </span>
            </div>
            <progress
              className={categoryStyles.progress({
                category: form.category
                  ? categoryThemeKey(form.category)
                  : undefined,
              })}
              max={steps.length}
              value={step + 1}
              aria-label="작성 진행률"
            />
            <fieldset disabled={busy} className={wizard.fields}>
              <section
                key={`${step}-${current}`}
                className={wizard.stage}
                aria-labelledby="editor-heading"
              >
                <h1
                  id="editor-heading"
                  ref={heading}
                  tabIndex={-1}
                  className={wizard.heading}
                >
                  {step === 1 ? "어떻게 시작할까요?" : headings[step]}
                </h1>
                {step === 0 && (
                  <div className={wizard.categories}>
                    {categories.data
                      ?.filter((c) => c.enabled)
                      .map((c) => (
                        <SurveyCategory
                          key={c.code}
                          category={c.code}
                          label={c.label}
                          isSelected={form.category === c.code}
                          onSelect={() => {
                            setForm({ ...form, category: c.code });
                            setError("");
                          }}
                        />
                      ))}
                  </div>
                )}
                {step === 1 && (
                  <div className={wizard.methods} aria-label="작성 방법">
                    {(["ai", "manual"] as const).map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        className={wizard.method({
                          selected: creationMode === mode,
                        })}
                        aria-expanded={creationMode === mode}
                        aria-controls={`creation-${mode}`}
                        onClick={() => {
                          setCreationMode(creationMode === mode ? null : mode);
                          setError("");
                        }}
                      >
                        <span className={wizard.methodIcon}>
                          {mode === "ai" ? (
                            <Sparkles size={22} />
                          ) : (
                            <PencilLine size={22} />
                          )}
                        </span>
                        <span className={wizard.methodText}>
                          <span className={wizard.methodTitle}>
                            {mode === "ai"
                              ? "AI로 초안 만들기"
                              : "직접 작성하기"}
                          </span>
                          <span className={wizard.methodCaption}>
                            {mode === "ai"
                              ? "주제부터 가볍게 시작"
                              : "내가 생각한 질문으로"}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          className={wizard.chevron({
                            expanded: creationMode === mode,
                          })}
                        />
                      </button>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <div id="creation-ai" hidden={creationMode !== "ai"}>
                    <SurveyAiDraft
                      key={form.category}
                      category={form.category}
                      hasContent={
                        !!(
                          form.title.trim() ||
                          form.description.trim() ||
                          form.questions.some(
                            (item) =>
                              item.title.trim() ||
                              item.options.some((value) => value.trim()),
                          )
                        )
                      }
                      onApply={(draft) => {
                        setForm((previous) => ({ ...previous, ...draft }));
                        setCurrent(0);
                        setError("");
                        setCreationMode("manual");
                        move(3);
                      }}
                    />
                  </div>
                )}
                {step === 1 && (
                  <div id="creation-manual" hidden={creationMode !== "manual"}>
                    <label className={styles.field}>
                      <span className={styles.label}>제목</span>
                      <Input
                        value={form.title}
                        maxLength={200}
                        placeholder="친구 사이, 어디까지 괜찮아?"
                        onChange={(e) =>
                          setForm({ ...form, title: e.target.value })
                        }
                        aria-invalid={!!error}
                        aria-describedby={error ? "editor-error" : undefined}
                      />
                      <span className={wizard.counter}>
                        {form.title.length}/200
                      </span>
                    </label>
                  </div>
                )}
                {step === 2 && (
                  <label className={styles.field}>
                    <span className={styles.label}>
                      소개 <span className={styles.small}>(선택)</span>
                    </span>
                    <textarea
                      className={wizard.description}
                      value={form.description}
                      maxLength={500}
                      placeholder="어떤 생각이 궁금한가요?"
                      onChange={(e) =>
                        setForm({ ...form, description: e.target.value })
                      }
                    />
                    <span className={wizard.counter}>
                      {form.description.length}/500
                    </span>
                  </label>
                )}
                {step === 3 && (
                  <div className={styles.stack}>
                    <label
                      className={option({
                        selected: form.visibility === "public",
                      })}
                    >
                      <span className={styles.row}>
                        <Globe2 size={22} />
                        <span>전체 공개</span>
                      </span>
                      <input
                        type="radio"
                        name="visibility"
                        checked={form.visibility === "public"}
                        onChange={() =>
                          setForm({ ...form, visibility: "public" })
                        }
                      />
                    </label>
                    <label
                      className={option({
                        selected: form.visibility === "unlisted",
                      })}
                    >
                      <span className={styles.row}>
                        <Link2 size={22} />
                        <span>링크가 있는 사람</span>
                      </span>
                      <input
                        type="radio"
                        name="visibility"
                        checked={form.visibility === "unlisted"}
                        onChange={() =>
                          setForm({ ...form, visibility: "unlisted" })
                        }
                      />
                    </label>
                  </div>
                )}
                {step === 4 && (
                  <div className={styles.stack}>
                    <div className={styles.between}>
                      <div
                        className={wizard.questionTabs}
                        aria-label="문항 선택"
                      >
                        {form.questions.map((_, i) => (
                          <button
                            type="button"
                            key={i}
                            className={chip({ active: current === i })}
                            aria-pressed={current === i}
                            onClick={() => {
                              setCurrent(i);
                              setError("");
                            }}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                      <Button
                        variant="ghost"
                        disabled={form.questions.length <= 1}
                        aria-label={`문항 ${current + 1} 삭제`}
                        onClick={() => {
                          setForm({
                            ...form,
                            questions: form.questions.filter(
                              (_, i) => i !== current,
                            ),
                          });
                          setCurrent(Math.max(0, current - 1));
                          setError("");
                        }}
                      >
                        <Trash2 size={17} />
                      </Button>
                    </div>
                    <label className={styles.field}>
                      <span className={styles.label}>문항 {current + 1}</span>
                      <Input
                        value={q.title}
                        maxLength={200}
                        placeholder="궁금한 질문"
                        onChange={(e) => updateQuestion(e.target.value)}
                      />
                    </label>
                    {q.options.map((value, i) => (
                      <div key={i} className={styles.optionRow}>
                        <Input
                          className={styles.input}
                          aria-label={`선택지 ${i + 1}`}
                          placeholder={`선택지 ${i + 1}`}
                          value={value}
                          maxLength={100}
                          onChange={(e) =>
                            updateOptions(
                              q.options.map((v, j) =>
                                j === i ? e.target.value : v,
                              ),
                            )
                          }
                        />
                        <Button
                          variant="ghost"
                          aria-label={`선택지 ${i + 1} 삭제`}
                          disabled={q.options.length <= 2}
                          onClick={() =>
                            updateOptions(q.options.filter((_, j) => j !== i))
                          }
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    ))}
                    <div className={styles.between}>
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={q.options.length >= 4}
                        onClick={() => updateOptions([...q.options, ""])}
                      >
                        <Plus size={16} />
                        선택지 추가
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        disabled={form.questions.length >= 12}
                        onClick={() => {
                          if (!validateQuestion()) return;
                          setForm({
                            ...form,
                            questions: [
                              ...form.questions,
                              { title: "", options: ["", ""] },
                            ],
                          });
                          setCurrent(form.questions.length);
                        }}
                      >
                        <Plus size={16} />
                        문항 추가 ({form.questions.length}/12)
                      </Button>
                    </div>
                  </div>
                )}
                {step === 5 && (
                  <div className={styles.stack}>
                    <CategoryCover category={form.category} />
                    <h2 className={styles.title}>{form.title}</h2>
                    {form.description && (
                      <p className={styles.muted}>{form.description}</p>
                    )}
                    <div className={styles.between}>
                      <span className={styles.small}>
                        {form.questions.length}문항 ·{" "}
                        {form.visibility === "public"
                          ? "전체 공개"
                          : "링크가 있는 사람"}
                      </span>
                      <Button size="sm" variant="ghost" onClick={() => move(1)}>
                        제목 수정
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => move(2)}>
                        소개 수정
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => move(3)}>
                        공개 범위 수정
                      </Button>
                    </div>
                    {form.questions.map((item, i) => (
                      <section key={i} className={styles.result}>
                        <div className={styles.between}>
                          <h3 className={styles.label}>
                            {i + 1}. {item.title}
                          </h3>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => {
                              setCurrent(i);
                              move(4);
                            }}
                          >
                            수정
                          </Button>
                        </div>
                        <ol className={styles.previewList}>
                          {item.options.map((value, j) => (
                            <li key={j}>{value}</li>
                          ))}
                        </ol>
                      </section>
                    ))}
                  </div>
                )}
              </section>
            </fieldset>
            {error && (
              <p id="editor-error" className={styles.error} role="alert">
                {error}
              </p>
            )}
            <div className={step === 1 ? wizard.titleFooter : wizard.footer}>
              <Button
                variant="ghost"
                disabled={step === 0 || busy}
                onClick={() => move(step - 1)}
              >
                <ArrowLeft size={16} />
                이전
              </Button>
              {(step !== 1 || creationMode === "manual") && (
                <Button
                  type="submit"
                  isPending={create.isPending}
                  disabled={create.isSuccess}
                  loadingText="게시 중…"
                >
                  {step === 5
                    ? "게시하기"
                    : step === 2 && !form.description.trim()
                      ? "건너뛰기"
                      : step === 4
                        ? "확인하기"
                        : "다음"}
                  {step < 5 && <ArrowRight size={16} />}
                </Button>
              )}
            </div>
          </form>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
