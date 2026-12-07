"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Bookmark, Footprints } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { useCourses } from "./hooks";
import { courseChip, styles } from "./styles";

export function MyCoursesPanel() {
  const { user, isReady } = useAuth();
  const params = useSearchParams();
  const router = useRouter();
  const scope = params.get("courses") === "saved" ? "saved" : "mine";
  const query = useCourses("", "", scope);
  const courses = query.data?.pages.flatMap((page) => page.data.items) ?? [];
  const select = (value: "mine" | "saved") => {
    const next = new URLSearchParams(params);
    next.set("view", "my");
    next.set("courses", value);
    router.replace(`/?${next}`, { scroll: false });
  };
  return (
    <section className={styles.mySection} aria-labelledby="my-courses-heading">
      <div className={styles.stopHeading}>
        <div>
          <h2 id="my-courses-heading" className={styles.sectionTitle}>
            내 발걸음
          </h2>
          <p className={styles.small}>
            직접 만든 코스와 다시 가고 싶은 곳을 모아 보세요.
          </p>
        </div>
        <Link href="/courses" className={styles.link}>
          코스 둘러보기 →
        </Link>
      </div>
      <div className={styles.filters} role="group" aria-label="내 코스 구분">
        <button
          type="button"
          className={courseChip({ active: scope === "mine" })}
          aria-pressed={scope === "mine"}
          onClick={() => select("mine")}
        >
          <Footprints size={16} /> 내 코스
        </button>
        <button
          type="button"
          className={courseChip({ active: scope === "saved" })}
          aria-pressed={scope === "saved"}
          onClick={() => select("saved")}
        >
          <Bookmark size={16} /> 저장한 코스
        </button>
      </div>
      {isReady && !user ? (
        <div className={styles.state}>
          <p>로그인하고 내 발걸음을 모아 보세요.</p>
          <Link
            href={`/login?${new URLSearchParams({ next: `/?${params}` })}`}
            className={styles.link}
          >
            로그인
          </Link>
        </div>
      ) : !isReady || query.isPending ? (
        <div className={styles.loading} role="status">
          <BrandLoading compact label="코스를 불러오는 중이에요" />
        </div>
      ) : query.isError ? (
        <div className={styles.state} role="alert">
          {query.error.message}
          <Button variant="secondary" onClick={() => void query.refetch()}>
            다시 시도
          </Button>
        </div>
      ) : !courses.length ? (
        <div className={styles.state}>
          <p>
            {scope === "mine"
              ? "아직 만든 코스가 없어요. 나만의 발걸음을 남겨 보세요."
              : "저장한 코스가 없어요. 마음에 드는 코스의 저장 버튼을 눌러 보세요."}
          </p>
          <Link
            href={scope === "mine" ? "/courses/new" : "/courses"}
            className={styles.link}
          >
            {scope === "mine" ? "코스 만들기" : "코스 발견하기"}
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          {courses.map((course) => (
            <article key={course.id} className={styles.panel}>
              <Link href={`/courses/${course.id}`} className={styles.myCard}>
                <p className={styles.small}>
                  {scope === "mine"
                    ? course.status === "draft"
                      ? "임시 저장 · 나만 보기"
                      : "공개한 코스"
                    : `${course.author_name}의 코스`}
                </p>
                <h3 className={styles.cardTitle}>{course.title}</h3>
                <p className={styles.tip}>
                  {course.region ? `${course.region} · ` : ""}
                  {course.places.length}곳
                </p>
                <p className={styles.small}>
                  {course.places.map((place) => place.name).join(" → ") ||
                    "장소를 추가해 코스를 완성해 보세요."}
                </p>
              </Link>
            </article>
          ))}
        </div>
      )}
      {user && query.hasNextPage && (
        <Button
          variant="secondary"
          isPending={query.isFetchingNextPage}
          onClick={() => void query.fetchNextPage()}
        >
          코스 더 보기
        </Button>
      )}
    </section>
  );
}
