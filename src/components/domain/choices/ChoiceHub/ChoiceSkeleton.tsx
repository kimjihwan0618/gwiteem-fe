import { Skeleton } from "@/components/ui/Skeleton";
import { choiceHubStyles } from "./styles";

export function ChoiceSkeleton() {
  return (
    <div
      className={choiceHubStyles.skeletonGrid}
      aria-label="질문을 불러오는 중"
      role="status"
    >
      {Array.from({ length: 4 }, (_, index) => (
        <Skeleton key={index} className={choiceHubStyles.skeletonCard} />
      ))}
    </div>
  );
}
