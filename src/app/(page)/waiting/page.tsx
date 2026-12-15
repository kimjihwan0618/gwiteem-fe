import { PageShell } from "@/components/layout/PageShell";
import { pageMetadata } from "@/lib/seo";
import { WaitingPanel } from "./WaitingPanel";

export const metadata = pageMetadata(
  "기다림 | 귀띔",
  "관심 있는 공공시설 예약, 문화행사와 장소 혼잡도 알림을 관리하세요.",
  "/waiting",
  false,
);
export default function Page() {
  return (
    <PageShell>
      <WaitingPanel />
    </PageShell>
  );
}
