import { BrandSpinner } from "@/components/ui/BrandLoading";
import { ChoiceSkeleton } from "./ChoiceSkeleton";
import { choiceHubStyles as styles } from "./styles";

export function SearchLoading() {
  return (
    <div aria-busy="true">
      <div className={styles.searchLoading} role="status" aria-live="polite">
        <BrandSpinner />
        <span>loading</span>
      </div>
      <ChoiceSkeleton />
    </div>
  );
}
