"use client";
import { useState } from "react";
import { Heart, Bookmark, LoaderCircle } from "lucide-react";
import {
  reactionVariants,
  reactionIcon,
  styles,
} from "./ReactionButton.styles";

type Props = {
  kind: "like" | "bookmark";
  isActive: boolean;
  count?: number;
  compact?: boolean;
  isPending?: boolean;
  canReact?: boolean;
  onToggle: () => void;
};

export function ReactionButton({
  kind,
  isActive,
  count,
  compact = false,
  isPending = false,
  canReact = true,
  onToggle,
}: Props) {
  const [celebrating, setCelebrating] = useState(false);
  const Icon = kind === "like" ? Heart : Bookmark;
  const label = kind === "like" ? "좋아요" : "저장";
  return (
    <button
      type="button"
      aria-label={isActive ? `${label} 취소` : label}
      aria-pressed={isActive}
      aria-busy={isPending}
      className={reactionVariants({ kind, active: isActive, compact })}
      disabled={isPending}
      onClick={(event) => {
        event.stopPropagation();
        if (canReact && !isActive) setCelebrating(true);
        onToggle();
      }}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {isPending ? (
          <LoaderCircle size={compact ? 16 : 18} className={styles.loader} />
        ) : (
          <Icon
            size={compact ? 16 : 18}
            className={reactionIcon({ active: isActive, celebrating })}
            onAnimationEnd={() => setCelebrating(false)}
          />
        )}
        {celebrating && !isPending && kind === "like" && (
          <span className={styles.particles}>
            <i />
            <i />
            <i />
            <i />
          </span>
        )}
      </span>
      <span className={styles.count}>
        {kind === "like" && count !== undefined
          ? count.toLocaleString()
          : isActive
            ? "저장됨"
            : "저장"}
      </span>
    </button>
  );
}
