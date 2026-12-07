"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactionButton } from "@/components/ui/ReactionButton";
import { useAuth } from "@/components/domain/auth/AuthProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { useCourseComments, useCourseMutation } from "./hooks";
import type { CourseComment } from "./type";
import { styles } from "./styles";

function CommentForm({
  courseId,
  parentId,
  comment,
  onDone,
  onCancel,
}: {
  courseId: number;
  parentId?: number;
  comment?: CourseComment;
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const [content, setContent] = useState(comment?.content ?? "");
  const mutation = useCourseMutation();
  return (
    <form
      className={styles.stack}
      onSubmit={async (e) => {
        e.preventDefault();
        if (!content.trim()) return;
        try {
          await mutation.mutateAsync({
            path: `/${courseId}/comments${comment ? `/${comment.id}` : ""}`,
            method: comment ? "PATCH" : "POST",
            body: {
              content: content.trim(),
              ...(!comment && parentId ? { parent_id: parentId } : {}),
            },
          });
          setContent("");
          onDone?.();
        } catch {
          /* 입력 유지 */
        }
      }}
    >
      <textarea
        className={styles.input}
        aria-label={
          comment ? "댓글 수정" : parentId ? "답글 내용" : "댓글 내용"
        }
        maxLength={1000}
        rows={3}
        value={content}
        disabled={mutation.isPending}
        onChange={(e) => setContent(e.target.value)}
        placeholder={
          parentId
            ? "답글을 남겨 주세요."
            : "다녀온 후기나 궁금한 점을 나눠 주세요."
        }
        required
      />
      <div className={styles.stopHeading}>
        <span className={styles.small}>{content.length}/1,000</span>
        <div className={styles.actions}>
          {onCancel && (
            <Button
              variant="ghost"
              disabled={mutation.isPending}
              onClick={onCancel}
            >
              취소
            </Button>
          )}
          <Button
            type="submit"
            disabled={!content.trim()}
            isPending={mutation.isPending}
          >
            {comment ? "수정 완료" : parentId ? "답글 등록" : "댓글 등록"}
          </Button>
        </div>
      </div>
    </form>
  );
}
function CommentItem({
  comment,
  courseId,
  children,
}: {
  comment: CourseComment;
  courseId: number;
  children?: React.ReactNode;
}) {
  const { user } = useAuth();
  const mutation = useCourseMutation();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [replying, setReplying] = useState(false);
  const [deleting, setDeleting] = useState(false);
  return (
    <article className={styles.comment}>
      <div className={styles.stopHeading}>
        <div className={styles.commentAuthor}>
          <Avatar name={comment.author_name} src={comment.avatar_url} />
          <p className={styles.placeTitle}>
            {comment.author_name}
            {comment.is_mine && " · 나"}
          </p>
        </div>
        <time className={styles.small}>
          {comment.created_at.slice(0, 10)}
          {comment.updated_at !== comment.created_at && " · 수정됨"}
        </time>
      </div>
      {editing ? (
        <CommentForm
          courseId={courseId}
          comment={comment}
          onDone={() => setEditing(false)}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <p className={styles.text}>{comment.content}</p>
      )}
      <div className={styles.actions}>
        <ReactionButton
          kind="like"
          compact
          isActive={comment.is_liked}
          count={comment.like_count}
          canReact={!!user}
          isPending={mutation.isPending}
          onToggle={() => {
            if (!user) {
              router.push("/login");
              return;
            }
            mutation.mutate({
              path: `/${courseId}/comments/${comment.id}/like`,
              method: comment.is_liked ? "DELETE" : "PUT",
            });
          }}
        />
        {!comment.parent_id &&
          (user ? (
            <Button variant="ghost" onClick={() => setReplying(!replying)}>
              답글 {replying ? "닫기" : "쓰기"}
            </Button>
          ) : (
            <Link href="/login" className={styles.link}>
              답글 쓰기
            </Link>
          ))}
        {comment.is_mine && !editing && (
          <>
            <Button
              variant="ghost"
              disabled={mutation.isPending}
              onClick={() => setEditing(true)}
            >
              수정
            </Button>
            <Button
              variant="ghost"
              disabled={mutation.isPending}
              onClick={() => setDeleting(true)}
            >
              삭제
            </Button>
          </>
        )}
      </div>
      {replying && (
        <CommentForm
          courseId={courseId}
          parentId={comment.id}
          onDone={() => setReplying(false)}
          onCancel={() => setReplying(false)}
        />
      )}
      {children}
      <ConfirmDialog
        isOpen={deleting}
        title="댓글을 삭제할까요?"
        description={
          comment.parent_id
            ? "삭제한 답글은 복구할 수 없어요."
            : "이 댓글에 달린 답글도 함께 삭제돼요."
        }
        destructive
        confirmLabel="삭제"
        isPending={mutation.isPending}
        onClose={() => setDeleting(false)}
        onConfirm={() =>
          mutation.mutate(
            { path: `/${courseId}/comments/${comment.id}`, method: "DELETE" },
            { onSuccess: () => setDeleting(false) },
          )
        }
      />
    </article>
  );
}
export function CourseComments({ courseId }: { courseId: number }) {
  const { user } = useAuth();
  const query = useCourseComments(courseId, true);
  const comments = query.data?.pages.flatMap((p) => p.data.items) ?? [];
  return (
    <section className={styles.form}>
      <h2 className={styles.sectionTitle}>
        함께 나누는 이야기{" "}
        <span className={styles.commentCount}>
          {(query.data?.pages[0].data.total_count ?? 0).toLocaleString()}개
        </span>
      </h2>
      {user ? (
        <CommentForm courseId={courseId} />
      ) : (
        <p className={styles.state}>
          로그인하고 코스에 대한 이야기를 남겨 보세요.{" "}
          <Link href="/login" className={styles.link}>
            로그인
          </Link>
        </p>
      )}
      {query.isPending ? (
        <p className={styles.loading}>
          <BrandLoading compact label="댓글을 불러오는 중이에요" />
        </p>
      ) : query.isError ? (
        <div className={styles.state} role="alert">
          {query.error.message}
          <Button variant="secondary" onClick={() => void query.refetch()}>
            다시 시도
          </Button>
        </div>
      ) : comments.length === 0 ? (
        <p className={styles.state}>첫 이야기를 남겨 주세요.</p>
      ) : (
        comments
          .filter((c) => !c.parent_id)
          .map((comment) => (
            <CommentItem key={comment.id} courseId={courseId} comment={comment}>
              <div className={styles.replies}>
                {comments
                  .filter((c) => c.parent_id === comment.id)
                  .map((reply) => (
                    <CommentItem
                      key={reply.id}
                      courseId={courseId}
                      comment={reply}
                    />
                  ))}
              </div>
            </CommentItem>
          ))
      )}
      {query.hasNextPage && (
        <Button
          variant="secondary"
          isPending={query.isFetchingNextPage}
          onClick={() => void query.fetchNextPage()}
        >
          댓글 더 보기
        </Button>
      )}
    </section>
  );
}
