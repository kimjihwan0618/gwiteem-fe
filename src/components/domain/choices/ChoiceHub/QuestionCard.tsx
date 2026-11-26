import type { ChoiceQuestion } from "@/app/(page)/(home)/type";
import { Check, Users } from "lucide-react";
import { CommentCountButton } from "./CommentCountButton";
import { LikeButton } from "./LikeButton";
import { Badge } from "@/components/ui/Badge";
import { getQuestionOptions } from "./choice-utils";
import {
  cardStyles as styles,
  cardOptionVariants,
} from "./QuestionCard.styles";
interface QuestionCardProps {
  question: ChoiceQuestion;
  isTight: boolean;
  onOpen: (id: number, tab?: "result" | "comments") => void;
  isLoggedIn: boolean;
  isLikePending: boolean;
  onToggleLike: (question: ChoiceQuestion) => void;
}
export function QuestionCard({
  question,
  onOpen,
  isLoggedIn,
  isLikePending,
  onToggleLike,
}: QuestionCardProps) {
  return (
    <article className={styles.root}>
      <div className={styles.top}>
        <Badge>
          {question.is_daily ? "오늘의 질문 · " : ""}
          {question.category_label}
        </Badge>
        {question.my_choice && (
          <span className={styles.done}>
            <Check size={13} />
            참여 완료
          </span>
        )}
      </div>
      <h3 className={styles.heading}>
        <button className={styles.title} onClick={() => onOpen(question.id)}>
          {question.title}
        </button>
      </h3>
      <div className={styles.options}>
        {getQuestionOptions(question).map(({ option, label }) => (
          <button
            key={option}
            className={cardOptionVariants({
              selected: question.my_choice === option,
            })}
            onClick={() => onOpen(question.id)}
            aria-label={label + ", 질문 보기"}
          >
            <span className={styles.letter}>{option}</span>
            <span className={styles.optionText}>{label}</span>
            {question.my_choice === option && (
              <Check size={16} className={styles.check} />
            )}
          </button>
        ))}
      </div>
      <div className={styles.footer}>
        <span className={styles.count}>
          <Users size={14} />
          {question.participant_count.toLocaleString()}회 선택
        </span>
        <div className={styles.actions}>
          <LikeButton
            compact
            isLiked={question.is_liked}
            likeCount={question.like_count}
            canLike={isLoggedIn}
            isPending={isLikePending}
            onToggle={() => onToggleLike(question)}
          />
          <CommentCountButton
            count={question.comment_count}
            onClick={() => onOpen(question.id, "comments")}
          />
        </div>
      </div>
    </article>
  );
}
