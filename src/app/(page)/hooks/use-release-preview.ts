import { useToast } from "@/components/ui/ToastProvider";

// 기다림과 계정 수정 기능을 공개할 때 해제한다.
export const releasePreview = true;

export function useReleasePreview() {
  const toast = useToast();
  return () => toast.info("아직 준비 중인 기능이에요.");
}
