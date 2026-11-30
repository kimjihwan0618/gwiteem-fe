"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, Heart, Share2 } from "lucide-react";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Button, buttonVariants } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useCourse, useCourseMutation } from "./hooks";
import { PlaceInformation } from "./PlaceInformation";
import { CourseDirections } from "./CourseDirections";
import { CourseCover } from "./CourseCover";
import { CourseComments } from "./CourseComments";
import { styles, stopButton } from "./styles";

export function CourseDetail({ id }: { id: number }) {
  const query = useCourse(id);
  const mutation = useCourseMutation();
  const { user } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [selected, setSelected] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  const [sharing, setSharing] = useState(false);
  const course = query.data?.data;
  const share = async () => {
    if (!course || sharing) return;
    setSharing(true);
    const url = new URL(`/courses/${id}`, window.location.origin).href;
    try {
      if (navigator.share)
        await navigator.share({
          title: course.title,
          text: "귀띔에서 이 코스를 만나보세요.",
          url,
        });
      else {
        await navigator.clipboard.writeText(url);
        toast.success("코스 링크를 복사했어요.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setShareUrl(url);
        toast.info("아래 링크를 복사해 공유해 주세요.");
      }
    } finally {
      setSharing(false);
    }
  };
  return (
    <PageShell>
      <Link href="/courses" className={styles.back}>
        ← 발걸음 목록
      </Link>
      {query.isPending ? (
        <div className={styles.loading}>코스를 불러오는 중이에요…</div>
      ) : query.isError || !course ? (
        <div className={styles.state} role="alert">
          {query.error?.message ?? "코스를 찾을 수 없어요."}
          <Button variant="secondary" onClick={() => void query.refetch()}>
            다시 시도
          </Button>
        </div>
      ) : (
        <div className={styles.stack}>
          {course.status === "draft" && (
            <p className={styles.notice}>
              임시 저장된 코스예요. 작성자에게만 보이며 공개 후 댓글과 공유를
              이용할 수 있어요.
            </p>
          )}
          <header className={styles.intro}>
            <div>
              <p className={styles.eyebrow}>
                {course.region ? `${course.region} · ` : ""}
                {course.purpose}
              </p>
              <h1 className={styles.title}>{course.title}</h1>
              <p className={styles.meta}>
                {course.author_name} · {course.created_at.slice(0, 10)}
                {course.duration_minutes
                  ? ` · 예상 ${course.duration_minutes}분`
                  : ""}
                {course.budget && ` · ${course.budget}`}
              </p>
            </div>
            {course.is_mine && (
              <div className={styles.actions}>
                <Link
                  href={`/courses/${id}/edit`}
                  className={buttonVariants({ variant: "secondary" })}
                >
                  수정
                </Link>
                <Button variant="ghost" onClick={() => setDeleting(true)}>
                  삭제
                </Button>
              </div>
            )}
          </header>
          {course.description && (
            <p className={styles.text}>{course.description}</p>
          )}
          {course.status === "published" && (
            <div className={styles.actions}>
              {user ? (
                <>
                  <Button
                    variant={course.is_liked ? "primary" : "secondary"}
                    aria-pressed={course.is_liked}
                    isPending={mutation.isPending}
                    onClick={() =>
                      mutation.mutate({
                        path: `/${id}/reactions/like`,
                        method: course.is_liked ? "DELETE" : "PUT",
                      })
                    }
                  >
                    <Heart size={17} /> 좋아요 {course.like_count}
                  </Button>
                  <Button
                    variant={course.is_saved ? "primary" : "secondary"}
                    aria-pressed={course.is_saved}
                    isPending={mutation.isPending}
                    onClick={() =>
                      mutation.mutate({
                        path: `/${id}/reactions/bookmark`,
                        method: course.is_saved ? "DELETE" : "PUT",
                      })
                    }
                  >
                    <Bookmark size={17} />
                    {course.is_saved ? "저장됨" : "저장"}
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    <Heart size={17} /> 좋아요 {course.like_count}
                  </Link>
                  <Link
                    href="/login"
                    className={buttonVariants({ variant: "secondary" })}
                  >
                    <Bookmark size={17} /> 저장
                  </Link>
                </>
              )}
              <Button
                variant="secondary"
                isPending={sharing}
                onClick={() => void share()}
              >
                <Share2 size={17} /> 공유하기
              </Button>
            </div>
          )}
          {shareUrl && (
            <label className={styles.label}>
              공유 링크
              <input
                className={styles.input}
                readOnly
                value={shareUrl}
                onFocus={(e) => e.target.select()}
              />
            </label>
          )}
          <div className={styles.split}>
            <div className={styles.stack}>
              <h2 className={styles.sectionTitle}>이렇게 걸어 보세요</h2>
              <ol className={styles.list}>
                {course.places.map((place, index) => (
                  <li key={place.provider_id} className={styles.stack}>
                    <button
                      className={stopButton({ active: selected === index })}
                      aria-pressed={selected === index}
                      onClick={() => setSelected(index)}
                    >
                      <div className={styles.place}>
                        <span className={styles.number}>{index + 1}</span>
                        <div>
                          <h3 className={styles.placeTitle}>
                            {place.name} · 지도에서 보기
                          </h3>
                          {place.note && (
                            <p className={styles.text}>{place.note}</p>
                          )}
                        </div>
                      </div>
                    </button>
                    <PlaceInformation place={place} />
                    {place.has_photo && (
                      <CourseCover
                        title={`${place.name} 사진`}
                        src={`/api/courses/${course.id}/places/${index}/photo?v=${course.revision}`}
                      />
                    )}
                  </li>
                ))}
              </ol>
              {!course.places.length && (
                <p className={styles.state}>아직 추가한 장소가 없어요.</p>
              )}
            </div>
            <aside className={styles.sticky}>
              <CourseDirections
                places={course.places}
                selectedIndex={selected}
                onSelect={setSelected}
              />
            </aside>
          </div>
          {course.status === "published" && <CourseComments courseId={id} />}
          <ConfirmDialog
            isOpen={deleting}
            title="코스를 삭제할까요?"
            description="장소, 댓글과 답글, 좋아요, 저장 기록이 함께 삭제되며 복구할 수 없어요."
            confirmLabel="코스 삭제"
            destructive
            isPending={mutation.isPending}
            onClose={() => setDeleting(false)}
            onConfirm={() =>
              mutation.mutate(
                { path: `/${id}`, method: "DELETE" },
                { onSuccess: () => router.push("/courses") },
              )
            }
          />
        </div>
      )}
    </PageShell>
  );
}
