import { CircleCheck, Shapes } from "lucide-react";
import {
  categoryThemes,
  categoryThemeKey,
} from "@/components/domain/surveys/CategoryCover";
import { categoryStyles } from "./SurveyCategory.styles";

const captions = {
  daily: "매일의 작은 생각",
  relationship: "우리 사이의 이야기",
  work: "일하며 드는 생각",
  spending: "나만의 선택 기준",
  taste: "좋아하는 것들",
  travel: "떠나고 싶은 순간",
};

export function SurveyCategory({
  category,
  label,
  isSelected,
  onSelect,
}: {
  category: string;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const key = categoryThemeKey(category);
  const { icon: Icon } = categoryThemes[key];
  return (
    <button
      type="button"
      className={categoryStyles.choice({ category: key, selected: isSelected })}
      aria-label={label}
      aria-pressed={isSelected}
      onClick={onSelect}
    >
      <span className={categoryStyles.icon({ category: key })}>
        <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className={categoryStyles.text}>
        <span className={categoryStyles.title}>{label}의 속마음</span>
        <span className={categoryStyles.caption}>{captions[key]}</span>
      </span>
      {isSelected && (
        <CircleCheck
          size={16}
          className={categoryStyles.check}
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function SurveyCategoryBadge({
  category,
  label,
}: {
  category: string;
  label?: string;
}) {
  const key = category ? categoryThemeKey(category) : undefined;
  const Icon = key ? categoryThemes[key].icon : Shapes;
  return (
    <span
      className={categoryStyles.badge({ category: key })}
      aria-live="polite"
    >
      <Icon size={17} aria-hidden="true" />
      {label ?? "카테고리 선택"}
      <span className={categoryStyles.context}>속마음 만들기</span>
    </span>
  );
}
