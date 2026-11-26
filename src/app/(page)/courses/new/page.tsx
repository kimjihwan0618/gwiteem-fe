import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import { ArrowLeft, GripVertical, Info, Plus } from "lucide-react";
import Link from "next/link";
import { CourseMap } from "../CourseMap";
import { styles } from "../styles";
export const metadata = pageMetadata(
  "코스 작성 미리보기 | 발걸음 | 귀띔",
  "나만의 코스를 만드는 발걸음 작성 화면 디자인 미리보기",
  "/courses/new",
);
export default function NewCoursePage() {
  return (
    <PageShell>
      <Link href="/courses" className={styles.back}>
        <ArrowLeft size={16} />
        발걸음으로
      </Link>
      <div className={styles.intro}>
        <div>
          <p className={styles.eyebrow}>발걸음 · 작성 미리보기</p>
          <h1 className={styles.title}>나만의 코스 만들기</h1>
          <p className={styles.description}>
            좋아하는 장소들을 하나의 이야기로 엮어보세요.
          </p>
        </div>
      </div>
      <div className={styles.notice}>
        <Info size={18} className={styles.noticeIcon} />
        <p>
          작성 화면의 디자인 미리보기입니다. 입력·장소 검색·순서 변경·저장은
          아직 지원하지 않습니다.
        </p>
      </div>
      <div className={styles.detail}>
        <div className={styles.form}>
          <div>
            <label htmlFor="place-preview" className={styles.label}>
              장소 검색
            </label>
            <input
              id="place-preview"
              className={styles.input}
              placeholder="장소명, 지역, 카페를 검색하세요"
              disabled
            />
            <ol className={styles.rows}>
              {["첫 번째 장소", "두 번째 장소", "세 번째 장소"].map(
                (label, i) => (
                  <li key={label} className={styles.row}>
                    <span className={styles.number}>{i + 1}</span>
                    <span className={styles.rowText}>{label}</span>
                    <GripVertical size={16} />
                  </li>
                ),
              )}
            </ol>
          </div>
          <Button variant="secondary" disabled>
            <Plus size={16} />
            장소 추가
          </Button>
          <div>
            <label htmlFor="title-preview" className={styles.label}>
              코스 제목
            </label>
            <input
              id="title-preview"
              className={styles.input}
              disabled
              placeholder="이 코스를 한 문장으로 소개해 주세요"
            />
          </div>
          <div>
            <label htmlFor="tip-preview" className={styles.label}>
              코스 소개
            </label>
            <textarea
              id="tip-preview"
              className={styles.input}
              disabled
              rows={4}
              placeholder="추천하는 이유, 소요 시간, 나만의 팁을 알려주세요"
            />
          </div>
          <div className={styles.formFooter}>
            <Button variant="secondary" disabled>
              임시 저장
            </Button>
            <Button disabled>코스 공유하기</Button>
          </div>
        </div>
        <section className={styles.panel}>
          <CourseMap />
          <div className={styles.panelBody}>
            <h2 className={styles.sectionTitle}>장소들이 코스가 되는 순간</h2>
            <p className={styles.tip}>
              선택한 장소와 방문 순서를 이곳에서 한눈에 확인할 수 있도록
              준비하고 있어요.
            </p>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
