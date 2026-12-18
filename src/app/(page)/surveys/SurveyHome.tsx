"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Footprints,
  Bell,
  MessageCircle,
  ChevronRight,
  ArrowLeft,
  Link2,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import { AppHeader } from "@/components/layout/AppHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Button, buttonVariants } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { CategoryCover } from "@/components/domain/surveys/CategoryCover";
import { useChoiceCategories } from "../hooks/use-choice-categories";
import { MyCoursesPanel } from "../courses/MyCoursesPanel";
import { WaitingPanel } from "../waiting/WaitingPanel";
import { choiceHubStyles as layout } from "@/components/domain/choices/ChoiceHub/styles";
import { refreshStyles as refresh } from "@/components/domain/choices/ChoiceHub/Refresh.styles";
import { styles, chip } from "./Survey.styles";
import { useSurveys, useSurveyGuestMigration } from "./hooks";

export default function SurveyHome() {
  return (
    <Suspense fallback={<BrandLoading />}>
      <Content />
    </Suspense>
  );
}
function Content() {
  useSurveyGuestMigration();
  const params = useSearchParams();

  const mine = params.get("view") === "my";
  const { user, isReady } = useAuth();
  const section =
    params.get("section") ??
    (params.has("courses")
      ? "courses"
      : params.has("scope")
        ? "surveys"
        : null);
  const current = sections.find((item) => item.id === section);
  return (
    <div className={layout.root}>
      <AppHeader />
      <main className={layout.main}>
        <div className={refresh.intro}>
          <div>
            {mine && current ? (
              <Link className={styles.link} href="/?view=my">
                <ArrowLeft size={16} />
                마이
              </Link>
            ) : (
              <p className={refresh.eyebrow}>
                {mine ? "MY GWITEEM" : "속마음"}
              </p>
            )}
            <h1 className={layout.pageHeading}>
              {mine
                ? (current?.title ?? "마이")
                : "혼자만 궁금했던 것, 함께 알아봐요."}
            </h1>
          </div>
          {mine && !current && (
            <Link href="/settings" className={refresh.settings}>
              <Settings size={17} />
              설정
            </Link>
          )}
        </div>
        {!mine ? (
          <SurveyFeed mine={false} />
        ) : !isReady ? (
          <BrandLoading />
        ) : !user ? (
          <div className={styles.state}>
            <p>로그인하고 내 활동을 확인해 보세요.</p>
            <Link
              href={{
                pathname: "/login",
                query: { next: "/?" + params.toString() },
              }}
              className={styles.link}
            >
              로그인
            </Link>
          </div>
        ) : !current ? (
          <nav aria-label="내 활동" className={styles.myMenu}>
            {sections.map(({ id, title, description, icon: Icon }) => (
              <Link
                key={id}
                className={styles.myItem}
                href={"/?view=my&section=" + id}
              >
                <span className={styles.myIcon}>
                  <Icon size={22} />
                </span>
                <span className={styles.between}>
                  <strong className={styles.title}>{title}</strong>
                  <ChevronRight size={18} />
                </span>
                <span className={styles.muted}>{description}</span>
              </Link>
            ))}
          </nav>
        ) : current.id === "waiting" ? (
          <WaitingPanel profile />
        ) : current.id === "courses" ? (
          <MyCoursesPanel />
        ) : (
          <SurveyFeed mine />
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
const sections = [
  {
    id: "waiting",
    title: "내 기다림",
    description: "기다림에서 받은 알림 내역",
    icon: Bell,
  },
  {
    id: "courses",
    title: "내 발걸음",
    description: "내가 만든 코스와 저장한 코스",
    icon: Footprints,
  },
  {
    id: "surveys",
    title: "내 속마음",
    description: "내가 만든 질문과 참여한 질문",
    icon: MessageCircle,
  },
];
function SurveyFeed({ mine }: { mine: boolean }) {
  const params = useSearchParams();
  const router = useRouter();
  const scope = mine
    ? params.get("scope") === "participated"
      ? "participated"
      : "created"
    : "all";
  const category = params.get("category") ?? "";
  const q = params.get("q") ?? "";
  const sort = params.get("sort") === "popular" ? "popular" : "latest";
  const categories = useChoiceCategories();
  const list = useSurveys(
    new URLSearchParams({ category, q, sort, scope }).toString(),
  );
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`${mine ? "/" : "/surveys"}?${next}`, { scroll: false });
  }
  const items = list.data?.pages.flatMap((p) => p.data.items) ?? [];
  return (
    <>
      {" "}
      {mine && (
        <nav className={styles.tabs} aria-label="내 속마음">
          <button
            className={chip({ active: scope === "created" })}
            aria-pressed={scope === "created"}
            onClick={() => update("scope", "created")}
          >
            내가 만든 질문
          </button>
          <button
            className={chip({ active: scope === "participated" })}
            aria-pressed={scope === "participated"}
            onClick={() => update("scope", "participated")}
          >
            참여한 질문
          </button>
        </nav>
      )}
      <nav className={styles.between} aria-label="질문 카테고리">
        <div className={styles.tabs}>
          <button
            className={chip({ active: !category })}
            aria-pressed={!category}
            onClick={() => update("category", "")}
          >
            전체
          </button>
          {categories.data
            ?.filter((c) => c.enabled)
            .map((c) => (
              <button
                key={c.code}
                className={chip({ active: category === c.code })}
                aria-pressed={category === c.code}
                onClick={() => update("category", c.code)}
              >
                {c.label}
              </button>
            ))}
        </div>
        {!mine && (
          <Link
            href="/questions/new"
            className={buttonVariants({ size: "md" })}
          >
            <Plus size={17} />
            질문 묶음 만들기
          </Link>
        )}
      </nav>
      {categories.isError && (
        <div className={styles.notice}>
          카테고리를 불러오지 못했어요.{" "}
          <Button variant="ghost" onClick={() => void categories.refetch()}>
            다시 시도
          </Button>
        </div>
      )}
      <section>
        <h2 className={styles.title}>
          {mine
            ? scope === "created"
              ? "내가 만든 질문"
              : "참여한 질문"
            : "함께 생각해 볼 질문"}
        </h2>
        <form
          className={styles.tools}
          onSubmit={(e) => {
            e.preventDefault();
            update(
              "q",
              String(new FormData(e.currentTarget).get("q") ?? "").trim(),
            );
          }}
        >
          <Input
            key={q}
            name="q"
            aria-label="질문 검색"
            placeholder="궁금한 주제를 찾아보세요"
            defaultValue={q}
            className={styles.search}
          />
          <Button type="submit" variant="secondary">
            검색
          </Button>
          <select
            aria-label="정렬"
            className={styles.select}
            value={sort}
            onChange={(e) => update("sort", e.target.value)}
          >
            <option value="latest">최신순</option>
            <option value="popular">참여순</option>
          </select>
        </form>
        {list.isPending ? (
          <div className={styles.grid}>
            <BrandLoading />
          </div>
        ) : list.isError && !list.data ? (
          <div className={styles.state}>
            <p>질문을 불러오지 못했어요.</p>
            <Button onClick={() => void list.refetch()}>다시 시도</Button>
          </div>
        ) : items.length === 0 ? (
          <div className={styles.state}>
            {mine
              ? "아직 질문이 없어요."
              : "아직 질문이 없어요. 새로운 질문 묶음을 만들어 보세요."}
          </div>
        ) : (
          <div className={styles.grid}>
            {items.map((item) => (
              <article key={item.slug} className={styles.card}>
                <Link
                  href={`/surveys/${item.slug}`}
                  className={styles.cardLink}
                >
                  <CategoryCover category={item.category} />
                  <div className={styles.row}>
                    {item.is_demo && (
                      <span className={styles.badge}>예시 콘텐츠</span>
                    )}
                    {item.visibility === "unlisted" && (
                      <span className={styles.badge}>
                        <Link2 size={12} />
                        링크 공개
                      </span>
                    )}
                  </div>
                  <h3 className={styles.title}>{item.title}</h3>
                  <p className={styles.muted}>{item.description}</p>
                  <div className={styles.between}>
                    <span className={styles.small}>
                      {item.question_count}문항
                    </span>
                    <span className={styles.row}>
                      <Users size={14} />
                      {item.participant_count}명 참여
                    </span>
                  </div>
                  <span className={styles.link}>
                    속마음 나누기 <ArrowUpRight size={16} />
                  </span>
                </Link>
              </article>
            ))}
          </div>
        )}
        {list.hasNextPage && (
          <div className={styles.more}>
            <Button
              variant="secondary"
              isPending={list.isFetchingNextPage}
              onClick={() => void list.fetchNextPage()}
            >
              더 보기
            </Button>
          </div>
        )}
        {list.isFetchNextPageError && (
          <p className={styles.error}>
            추가 질문을 불러오지 못했어요. 더 보기를 다시 눌러 주세요.
          </p>
        )}
      </section>
    </>
  );
}
