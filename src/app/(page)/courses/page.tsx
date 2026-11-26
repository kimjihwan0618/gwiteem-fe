import { PageShell } from "@/components/layout/PageShell";
import { buttonVariants } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import {
  ArrowUpRight,
  Clock3,
  Footprints,
  Info,
  MapPin,
  Plus,
  Search,
} from "lucide-react";
import Link from "next/link";
import { CourseMap } from "./CourseMap";
import { courseChip, styles } from "./styles";
import { coursePreviews } from "./type";
export const metadata = pageMetadata(
  "발걸음 | 귀띔",
  "좋은 장소를 엮어 나누는 나만의 코스. 귀띔 발걸음의 화면을 미리 만나보세요.",
  "/courses",
);
export default function CoursesPage() {
  return (
    <PageShell>
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>발걸음</p>
          <h1 className={styles.title}>다음 약속, 어디로 갈까요?</h1>
          <p className={styles.description}>
            좋은 장소를 엮어, 함께 걷고 싶은 코스로.
          </p>
        </div>
        <Link href="/courses/new" className={buttonVariants()}>
          <Plus size={17} />
          코스 작성 미리보기
        </Link>
      </div>
      <div className={styles.notice}>
        <Info size={18} className={styles.noticeIcon} />
        <p>
          발걸음을 준비하고 있어요. 아래 코스는 디자인 확인용 예시이며,
          검색·저장·공유 기능은 아직 제공되지 않습니다.
        </p>
      </div>
      <div className={styles.search}>
        <Search size={18} />
        <span>지역이나 코스로 찾기 · 준비 중</span>
      </div>
      <div className={styles.toolbar}>
        <div className={styles.filters}>
          {["전체", "데이트", "친구", "혼자", "가족"].map((label, index) => (
            <span key={label} className={courseChip({ active: index === 0 })}>
              {label}
            </span>
          ))}
        </div>
        <span className={styles.meta}>코스 미리보기 3개</span>
      </div>
      <div className={styles.grid}>
        {coursePreviews.map((course, index) => (
          <article key={course.slug} className={styles.card}>
            <Link href={`/courses/${course.slug}`} className={styles.cardLink}>
              <CourseMap variant={index} />
              <div className={styles.cardBody}>
                <h2 className={styles.cardTitle}>{course.title}</h2>
                <p className={styles.meta}>
                  <MapPin size={13} />
                  {course.region}
                  <span>·</span>
                  {course.purpose}
                  <span>·</span>도보
                </p>
                <div className={styles.cardBottom}>
                  <span className={styles.inline}>
                    <Clock3 size={14} />
                    3곳 · {course.duration}
                  </span>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </div>
              </div>
            </Link>
          </article>
        ))}
      </div>
      <div className={styles.more}>
        <Footprints size={24} className={styles.arrow} />
        <p>
          익숙한 동네도, 누군가의 발걸음을 따라가면 새로워져요.
          <br />곧 여러분의 코스를 이곳에서 만나볼 수 있어요.
        </p>
      </div>
    </PageShell>
  );
}
