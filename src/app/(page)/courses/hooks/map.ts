"use client";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import type { KakaoSDK } from "../type/kakao";
import { apiClient } from "@/lib/api/client";
import { queryKeys } from "@/lib/query-keys";

let loading: Promise<KakaoSDK> | undefined;
function loadMap(): Promise<KakaoSDK> {
  if (loading) return loading;
  loading = apiClient(
    "/api/courses/map-config",
    z.object({ javascriptKey: z.string() }),
  )
    .then(
      ({ data }) =>
        new Promise<KakaoSDK>((resolve, reject) => {
          const key = data.javascriptKey;
          if (!key) {
            reject(
              new Error(
                "지도 연결을 준비 중이에요. 코스와 댓글은 계속 볼 수 있어요.",
              ),
            );
            return;
          }
          const script = document.createElement("script");
          const timer = window.setTimeout(() => {
            script.remove();
            reject(
              new Error("지도를 불러오지 못했어요. 연결 상태를 확인해 주세요."),
            );
          }, 15000);
          script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(key)}&autoload=false&libraries=services`;
          script.async = true;
          script.onload = () => {
            if (!window.kakao) {
              clearTimeout(timer);
              script.remove();
              reject(new Error("지도 사용 설정을 확인해 주세요."));
              return;
            }
            window.kakao.maps.load(() => {
              clearTimeout(timer);
              if (window.kakao) resolve(window.kakao);
            });
          };
          script.onerror = () => {
            clearTimeout(timer);
            script.remove();
            reject(new Error("지도에 연결할 수 없어요. 다시 시도해 주세요."));
          };
          document.head.appendChild(script);
        }),
    )
    .catch((error: unknown) => {
      loading = undefined;
      throw error;
    });
  return loading;
}
export function useMapSDK() {
  return useQuery({
    queryKey: queryKeys.courses.map,
    queryFn: loadMap,
    staleTime: Infinity,
    retry: false,
  });
}
const searchSchema = z.array(
  z.object({
    id: z.string(),
    place_name: z.string(),
    road_address_name: z.string(),
    address_name: z.string(),
    x: z.coerce.number().min(-180).max(180),
    y: z.coerce.number().min(-90).max(90),
  }),
);
export function usePlaceSearch(query: string) {
  const sdk = useMapSDK();
  return useQuery({
    queryKey: queryKeys.courses.places(query),
    enabled: !!sdk.data && !!query.trim(),
    retry: false,
    queryFn: () =>
      new Promise<z.infer<typeof searchSchema>>((resolve, reject) => {
        const timer = setTimeout(
          () =>
            reject(
              new Error("장소 검색이 지연되고 있어요. 다시 시도해 주세요."),
            ),
          15000,
        );
        new sdk.data!.maps.services.Places().keywordSearch(
          query.trim(),
          (data, status) => {
            clearTimeout(timer);
            if (status === "ZERO_RESULT") {
              resolve([]);
              return;
            }
            if (status !== "OK") {
              reject(new Error("장소를 검색하지 못했어요."));
              return;
            }
            const parsed = searchSchema.safeParse(data);
            if (parsed.success) resolve(parsed.data);
            else reject(new Error("장소 정보를 확인할 수 없어요."));
          },
        );
      }),
  });
}
