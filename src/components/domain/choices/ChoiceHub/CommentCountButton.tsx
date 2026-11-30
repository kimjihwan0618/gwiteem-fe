import { MessageCircle } from "lucide-react";
import { commentStyles } from "./Comments.styles";

export function CommentCountButton({
  count,
  onClick,
}: {
  count: number;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      className={commentStyles.countButton}
      aria-label={`댓글 ${count}개 보기`}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      <MessageCircle size={15} />
      <span className={commentStyles.count}>{count.toLocaleString()}개</span>
    </button>
  );
}
