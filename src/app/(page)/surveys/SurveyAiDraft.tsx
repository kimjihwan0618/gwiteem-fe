"use client";

import { useState } from "react";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useGenerateSurveyDraft } from "./hooks";
import { surveyDraftRequestSchema, type SurveyDraft } from "./type";
import { surveyPromptExamples } from "./type/ai-prompts";
import { aiStyles as styles } from "./SurveyAiDraft.styles";

export function SurveyAiDraft({
  category,
  hasContent,
  onApply,
}: {
  category: string;
  hasContent: boolean;
  onApply: (draft: SurveyDraft) => void;
}) {
  const examples = surveyPromptExamples[category] ?? surveyPromptExamples.daily;
  const [prompt, setPrompt] = useState("");
  const [count, setCount] = useState(5);
  const [draft, setDraft] = useState<SurveyDraft | null>(null);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const generate = useGenerateSurveyDraft();
  const toast = useToast();
  function requestDraft() {
    if (generate.isPending) return;
    const parsed = surveyDraftRequestSchema.safeParse({
      category,
      prompt,
      question_count: count,
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "입력을 확인해 주세요.");
      return;
    }
    setError("");
    generate.mutate(parsed.data, {
      onSuccess: (response) => {
        setDraft(response.data);
        toast.success(response.message);
      },
      onError: (failure) => {
        setError(failure.message);
        toast.error(failure.message);
      },
    });
  }
  function apply() {
    if (!draft) return;
    setConfirm(false);
    onApply(draft);
  }
  return (
    <section className={styles.root} aria-label="AI 초안 만들기">
      <header className={styles.header}>
        <span className={styles.icon}>
          <Sparkles size={24} />
        </span>
        <div>
          <p className={styles.eyebrow}>AI DRAFT</p>
          <h2 className={styles.heading}>궁금한 생각을 질문으로</h2>
        </div>
        <span className={styles.badge}>AI 초안</span>
      </header>
      <div id="survey-ai-panel" className={styles.panel}>
        <fieldset disabled={generate.isPending} className={styles.fields}>
          <label className={styles.field}>
            <span className={styles.label}>어떤 질문을 만들까요?</span>
            <textarea
              className={styles.input}
              value={prompt}
              maxLength={1500}
              placeholder={examples.placeholder}
              onChange={(event) => setPrompt(event.target.value)}
            />
          </label>
          <div className={styles.examples} aria-label="추천 주제">
            {examples.topics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                className={styles.example}
                onClick={() => {
                  setPrompt(topic.prompt);
                  setError("");
                }}
              >
                {topic.label}
                <ArrowUpRight size={13} />
              </button>
            ))}
          </div>
          <label className={styles.countField}>
            <span className={styles.label}>문항 수</span>
            <select
              className={styles.select}
              value={count}
              onChange={(event) => setCount(Number(event.target.value))}
            >
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                (value) => (
                  <option key={value} value={value}>
                    {value}개
                  </option>
                ),
              )}
            </select>
          </label>
          <p className={styles.hint}>
            입력한 주제는 초안 생성을 위해 OpenAI에 전송됩니다. 개인정보는 넣지
            마세요.
          </p>
        </fieldset>
        <Button
          className={styles.generate}
          isPending={generate.isPending}
          loadingText="초안 만드는 중…"
          onClick={requestDraft}
        >
          <Sparkles size={17} />
          {draft ? "다시 생성" : "AI 초안 만들기"}
        </Button>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        {draft && (
          <div className={styles.preview} aria-live="polite">
            <h2 className={styles.title}>{draft.title}</h2>
            <p className={styles.hint}>{draft.description}</p>
            {draft.questions.map((question, index) => (
              <section key={index} className={styles.question}>
                <h3 className={styles.label}>
                  {index + 1}. {question.title}
                </h3>
                <ul className={styles.options}>
                  {question.options.map((option, optionIndex) => (
                    <li key={optionIndex}>{option}</li>
                  ))}
                </ul>
              </section>
            ))}
            <Button
              disabled={generate.isPending}
              onClick={() => (hasContent ? setConfirm(true) : apply())}
            >
              초안 적용
            </Button>
          </div>
        )}
      </div>
      <ConfirmDialog
        isOpen={confirm}
        title="AI 초안을 적용할까요?"
        description="작성 중인 제목·소개·문항이 이 초안으로 바뀝니다. 카테고리와 공개 범위는 유지됩니다."
        confirmLabel="초안 적용"
        onConfirm={apply}
        onClose={() => setConfirm(false)}
      />
    </section>
  );
}
