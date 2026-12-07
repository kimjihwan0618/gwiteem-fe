"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { Heart, MessageCircle, Plus } from "lucide-react";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { PageShell } from "@/components/layout/PageShell";
import { Button, buttonVariants } from "@/components/ui/Button";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { useCourses } from "./hooks";
import { purposes } from "./type";
import { CourseCover } from "./CourseCover";
import { styles } from "./styles";
import { cn } from "@/lib/cn";
import { editorialStyles } from "@/components/domain/choices/ChoiceHub/editorial.styles";
import { refreshStyles } from "@/components/domain/choices/ChoiceHub/Refresh.styles";
import { choiceHubStyles } from "@/components/domain/choices/ChoiceHub/styles";
import { CourseFilterBar } from "./CourseFilterBar";

export function CoursesPage() {
  const params = useSearchParams();
  const router = useRouter();
  const { isReady } = useAuth();
  const q = params.get("q") ?? "";
  const purpose = params.get("purpose") ?? "";
  const sentinel = useRef<HTMLDivElement>(null);
  const query = useCourses(q, purpose, "all");
  const courses = query.data?.pages.flatMap((p) => p.data.items) ?? [];
  const {
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
  } = query;
  useEffect(() => {
    if (
      !sentinel.current ||
      !hasNextPage ||
      isFetchingNextPage ||
      isFetchNextPageError
    )
      return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void fetchNextPage();
      },
      { rootMargin: "300px" },
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    fetchNextPage,
    courses.length,
  ]);

  const filter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    next.delete("scope");
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`/courses?${next}`, { scroll: false });
  };
  return (
    <PageShell>
      <header className={refreshStyles.intro}>
        <div>
          <p className={styles.eyebrow}>좋은 곳을 잇다</p>
          <h1 className={styles.title}>발걸음</h1>
          <p className={choiceHubStyles.subtitle}>
            누군가의 좋은 하루가, 나의 다음 코스가 되도록.
          </p>
        </div>
      </header>
      <nav className={editorialStyles.categories} aria-label="코스 카테고리">
        {["", ...purposes].map((value) => (
          <button
            key={value}
            type="button"
            className={cn(
              editorialStyles.category,
              purpose === value && editorialStyles.categoryActive,
            )}
            aria-pressed={purpose === value}
            onClick={() => filter("purpose", value)}
          >
            {value || "전체"}
          </button>
        ))}
        <Link
          href="/courses/new"
          className={cn(
            buttonVariants({ variant: "primary", size: "md" }),
            editorialStyles.categoryCreate,
          )}
        >
          <Plus size={17} /> 코스 만들기
        </Link>
      </nav>
      <div className={editorialStyles.listHeader}>
        <h2 className={editorialStyles.listHeading}>함께 걸어 볼 코스</h2>
      </div>
      <CourseFilterBar
        key={q}
        query={q}
        purpose={purpose}
        onSearch={(value) => filter("q", value)}
        onPurposeChange={(value) => filter("purpose", value)}
      />
      {!isReady || query.isPending ? (
        <div className={styles.loading} role="status">
          <BrandLoading compact label="코스를 불러오는 중이에요" />
        </div>
      ) : query.isError && !courses.length ? (
        <div className={styles.state} role="alert">
          {query.error.message}
          <Button variant="secondary" onClick={() => void query.refetch()}>
            다시 시도
          </Button>
        </div>
      ) : !courses.length ? (
        <div className={styles.state}>
          아직 코스가 없어요. 좋은 장소를 엮어 첫 발걸음을 남겨 보세요.
        </div>
      ) : (
        <div className={styles.stack}>
          <div className={styles.grid}>
            {courses.map((course) => (
              <article className={styles.card} key={course.id}>
                <Link
                  className={styles.courseCardLink}
                  href={`/courses/${course.id}`}
                >
                  <CourseCover
                    src={
                      course.has_photo
                        ? `/api/courses/${course.id}/photo?v=${course.revision}`
                        : undefined
                    }
                    title={course.title}
                  />
                  <div className={styles.courseCardBody}>
                    <p className={styles.small}>
                      {course.region ? `${course.region} · ` : ""}
                      {course.purpose}
                      {course.status === "draft" && " · 임시 저장"}
                    </p>
                    <h2 className={styles.courseCardTitle}>{course.title}</h2>
                    <p className={styles.courseCardRoute}>
                      {course.places.map((p) => p.name).join(" → ") ||
                        "장소를 추가해 주세요"}
                    </p>
                    <div className={styles.courseCardMeta}>
                      <span>{course.author_name}</span>
                      <span className={styles.inline}>
                        <Heart size={14} />
                        {course.like_count}
                      </span>
                      <span className={styles.inline}>
                        <MessageCircle size={14} />
                        {course.comment_count}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <div ref={sentinel} className={styles.pagination} role="status">
            {query.isFetchingNextPage ? (
              <BrandLoading compact label="다음 코스를 불러오는 중이에요" />
            ) : query.isFetchNextPageError ? (
              <Button
                variant="secondary"
                onClick={() => void query.fetchNextPage()}
              >
                다시 불러오기
              </Button>
            ) : !query.hasNextPage ? (
              "모든 코스를 둘러봤어요."
            ) : (
              "아래로 내려 더 많은 코스를 만나보세요."
            )}
          </div>
        </div>
      )}
      <ScrollToTop />
    </PageShell>
  );
}
