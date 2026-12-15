import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { pageMetadata } from "@/lib/seo";
import { paths, kinds, pathFor } from "../model";
import { WaitingPanel } from "../WaitingPanel";

type Props = { params: Promise<{ kind: string }> };
async function resolveKind({ params }: Props) {
  const { kind } = await params;
  const selected = kinds[paths.findIndex((path) => path === kind)];
  if (!selected) notFound();
  return selected;
}
export async function generateMetadata(props: Props) {
  const selected = await resolveKind(props);
  return pageMetadata(
    selected + " 기다림 | 귀띔",
    selected + " 알림 조건과 수신 방법을 설정하세요.",
    pathFor(selected),
    false,
  );
}
export default async function Page(props: Props) {
  const selected = await resolveKind(props);
  return (
    <PageShell>
      <WaitingPanel selected={selected} />
    </PageShell>
  );
}
