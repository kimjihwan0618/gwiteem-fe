import { BrandMark } from "./BrandMark";
import { brandLogoStyles as styles } from "./styles";
export function BrandLogo() {
  return (
    <span className={styles.root} aria-label="귀띔">
      <BrandMark className={styles.mark} />
      <span className={styles.wordmark}>귀띔</span>
    </span>
  );
}
