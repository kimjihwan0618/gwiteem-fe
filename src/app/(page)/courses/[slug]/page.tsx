import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Bookmark, Info } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import { coursePreviews } from "../type";
import { CourseMap } from "../CourseMap";
import { styles, courseChip } from "../styles";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return coursePreviews.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const course = coursePreviews.find((item) => item.slug === slug);
  return pageMetadata(
    `${course?.title ?? "코스"} | 발걸음 | 귀뜸`,
    "발걸음 코스 상세 디자인 미리보기",
    `/courses/${slug}`,
  );
}
export default async function CourseDetail({ params }: Props) {
  const { slug } = await params;
  const index = coursePreviews.findIndex((item) => item.slug === slug);
  const course = coursePreviews[index];
  if (!course) notFound();
  return (
    <PageShell>
      <Link href="/courses" className={styles.back}>
        <ArrowLeft size={16} />
        발걸음으로
      </Link>
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>발걸음 · 예시 코스</p>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.description}>{course.description}</p>
          <div className={styles.tags}>
            {[course.region, course.purpose, "도보", course.duration].map(
              (tag) => (
                <span key={tag} className={courseChip({ active: false })}>
                  {tag}
                </span>
              ),
            )}
          </div>
        </div>
        <Button disabled>
          <Bookmark size={16} />
          저장 준비 중
        </Button>
      </div>
      <div className={styles.notice}>
        <Info size={18} className={styles.noticeIcon} />
        <p>
          디자인 미리보기입니다. 장소·예산·시간은 예시이며 지도는 실제 길찾기
          경로가 아닙니다.
        </p>
      </div>
      <div className={styles.detail}>
        <section className={styles.panel} aria-label="코스 지도">
          <CourseMap variant={index} />
          <div className={styles.panelBody}>
            <h2 className={styles.sectionTitle}>이렇게 걸어보세요</h2>
            <p className={styles.tip}>{course.description}</p>
            <p className={styles.footerNote}>예상 예산 · {course.budget}</p>
          </div>
        </section>
        <section className={styles.panel}>
          <div className={styles.panelBody}>
            <h2 className={styles.sectionTitle}>발걸음의 순서</h2>
            <ol className={styles.timeline}>
              {course.places.map((place, i) => (
                <li key={place} className={styles.place}>
                  <span className={styles.number}>{i + 1}</span>
                  <div>
                    <h3 className={styles.placeTitle}>{place}</h3>
                    <p className={styles.tip}>{course.tips[i]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
