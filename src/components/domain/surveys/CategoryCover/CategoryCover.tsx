import {
  BriefcaseBusiness,
  Coffee,
  Headphones,
  House,
  Map,
  MessagesSquare,
  ShoppingBag,
  Sparkles,
  Sun,
  Wallet,
  Luggage,
  Heart,
} from "lucide-react";
import { cover, styles } from "./CategoryCover.styles";
export const categoryThemes = {
  daily: { label: "일상", icon: House, detail: Sun },
  relationship: { label: "관계", icon: MessagesSquare, detail: Heart },
  work: { label: "직장", icon: BriefcaseBusiness, detail: Coffee },
  spending: { label: "소비", icon: Wallet, detail: ShoppingBag },
  taste: { label: "취향", icon: Headphones, detail: Sparkles },
  travel: { label: "여행", icon: Luggage, detail: Map },
};
export function categoryThemeKey(value: string): keyof typeof categoryThemes {
  return value === "relationship" ||
    value === "work" ||
    value === "spending" ||
    value === "taste" ||
    value === "travel"
    ? value
    : "daily";
}
export function CategoryCover({ category }: { category: string }) {
  const key = categoryThemeKey(category);
  const { label, icon: Icon, detail: Detail } = categoryThemes[key];
  return (
    <div className={cover({ category: key })}>
      <span className={styles.label}>{label}의 속마음</span>
      <div className={styles.art} aria-hidden="true">
        <Detail size={23} className={styles.secondary} />
        <Icon size={48} strokeWidth={1.5} className={styles.primary} />
      </div>
    </div>
  );
}
