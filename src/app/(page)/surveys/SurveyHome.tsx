"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Footprints,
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
import { choiceHubStyles as layout } from "@/components/domain/choices/ChoiceHub/styles";
import { refreshStyles as refresh } from "@/components/domain/choices/ChoiceHub/Refresh.styles";
import { styles, chip } from "./Survey.styles";
import { useSurveys, useSurveyGuestMigration } from "./hooks";

export default function SurveyHome() {
  return (
    <Suspense fallback={<div className={styles.skeleton} />}>
      <Content />
    </Suspense>
  );
}
function Content() {
  useSurveyGuestMigration();
  const params = useSearchParams();
  const router = useRouter();
  const { user, isReady } = useAuth();
  const mine = params.get("view") === "my";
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
    !mine || !!user,
  );
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/?${next}`, { scroll: false });
  }
  const items = list.data?.pages.flatMap((p) => p.data.items) ?? [];
  return (
    <div className={layout.root}>
      <AppHeader />
      <main className={layout.main}>
        <div className={refresh.intro}>
          <div>
            <p className={refresh.eyebrow}>{mine ? "MY GWITEEM" : "속마음"}</p>
            <h1 className={layout.pageHeading}>
              {mine ? "마이" : "혼자만 궁금했던 것, 함께 알아봐요."}
            </h1>
          </div>
          {mine && (
            <Link href="/settings" className={refresh.settings}>
              <Settings size={17} />
              설정
            </Link>
          )}
        </div>
        {mine && user && <MyCoursesPanel />}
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
          <Link
            href="/questions/new"
            className={buttonVariants({ size: "md" })}
          >
            <Plus size={17} />
            질문 묶음 만들기
          </Link>
        </nav>
        {categories.isError && (
          <div className={styles.notice}>
            카테고리를 불러오지 못했어요.{" "}
            <Button variant="ghost" onClick={() => void categories.refetch()}>
              다시 시도
            </Button>
          </div>
        )}
        <div className={refresh.contentLayout}>
          <section>
            <h2 className={styles.title}>함께 생각해 볼 질문</h2>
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
            {mine && isReady && !user ? (
              <div className={styles.state}>
                <p>로그인하고 내 속마음을 모아 보세요.</p>
                <Link
                  href="/login?next=%2F%3Fview%3Dmy"
                  className={styles.link}
                >
                  로그인
                </Link>
              </div>
            ) : list.isPending ? (
              <div className={styles.grid}>
                <div className={styles.skeleton} />
                <div className={styles.skeleton} />
              </div>
            ) : list.isError && !list.data ? (
              <div className={styles.state}>
                <p>질문을 불러오지 못했어요.</p>
                <Button onClick={() => void list.refetch()}>다시 시도</Button>
              </div>
            ) : items.length === 0 ? (
              <div className={styles.state}>
                아직 질문이 없어요. 새로운 질문 묶음을 만들어 보세요.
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
                          {item.question_count}문항 · 약{" "}
                          {Math.max(1, Math.ceil(item.question_count / 3))}분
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
          <aside className={refresh.sidebar}>
            <section className={refresh.aside}>
              <div className={refresh.asideIcon}>
                <Footprints size={23} />
              </div>
              <h2 className={refresh.asideTitle}>
                생각을 나누고,
                <br />
                좋은 곳을 잇다.
              </h2>
              <p className={refresh.asideText}>
                나만 아는 장소들을 엮어
                <br />
                함께 걷고 싶은 코스로.
              </p>
              <Link href="/courses" className={refresh.asideLink}>
                발걸음 둘러보기
                <ArrowUpRight size={16} />
              </Link>
            </section>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
