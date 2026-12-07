import { BrandMark } from "@/components/ui/BrandLogo";
import animation from "./BrandLoading.module.css";
import { styles, spinner } from "./BrandLoading.styles";

export function BrandSpinner({ size = "sm" }: { size?: "sm" | "md" | "lg" }) {
  return (
    <span className={spinner({ size })} aria-hidden="true">
      <BrandMark className={animation.mark} />
    </span>
  );
}

export function BrandLoading({
  label = "불러오는 중",
  compact = false,
}: {
  label?: string;
  compact?: boolean;
}) {
  return (
    <span
      className={compact ? styles.compact : styles.root}
      role="status"
      aria-live="polite"
      aria-busy="true"
    >
      <BrandSpinner size={compact ? "md" : "lg"} />
      <span className={styles.label}>{label}</span>
    </span>
  );
}
