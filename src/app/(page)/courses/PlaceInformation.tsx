import type { CoursePlace } from "./type";
import { styles } from "./styles";

export function PlaceInformation({ place }: { place: CoursePlace }) {
  const hasDetails = /^\d+$/.test(place.provider_id);
  const href = hasDetails
    ? `https://place.map.kakao.com/${place.provider_id}`
    : `https://map.kakao.com/link/map/${encodeURIComponent(place.name)},${place.latitude},${place.longitude}`;
  return (
    <div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.link}
        aria-label={`${place.name} ${hasDetails ? "가게·장소 정보" : "위치 정보"} (카카오맵 새 창)`}
      >
        {place.name} ↗
      </a>
      <p className={styles.small}>{place.address || "주소 정보 없음"}</p>
    </div>
  );
}
