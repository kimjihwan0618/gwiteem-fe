"use client";
import { ReactionButton } from "@/components/ui/ReactionButton";

interface LikeButtonProps {
  isLiked: boolean;
  likeCount: number;
  canLike: boolean;
  isPending?: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function LikeButton({
  isLiked,
  likeCount,
  canLike,
  isPending = false,
  onToggle,
  compact = false,
}: LikeButtonProps) {
  return (
    <ReactionButton
      kind="like"
      isActive={isLiked}
      count={likeCount}
      canReact={canLike}
      isPending={isPending}
      onToggle={onToggle}
      compact={compact}
    />
  );
}
