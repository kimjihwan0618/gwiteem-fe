import type { CoursePlace } from "./type";
import { ExternalLink } from "lucide-react";
import { placeActionStyles } from "./PlaceAction.styles";
import { styles } from "./styles";

export function PlaceInformation({
  place,
  isCompact = false,
}: {
  place: CoursePlace;
  isCompact?: boolean;
}) {
  const hasDetails = /^\d+$/.test(place.provider_id);
  const href = hasDetails
    ? `https://place.map.kakao.com/${place.provider_id}`
    : `https://map.kakao.com/link/map/${encodeURIComponent(place.name)},${place.latitude},${place.longitude}`;
  return (
    <div className={isCompact ? placeActionStyles.wrapper : undefined}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={isCompact ? placeActionStyles.control : styles.link}
        aria-label={`${place.name} ${hasDetails ? "가게·장소 정보" : "위치 정보"} (카카오맵 새 창)`}
      >
        {isCompact ? (
          <ExternalLink size={20} aria-hidden="true" />
        ) : (
          `${place.name} ↗`
        )}
      </a>
      {isCompact && (
        <span className={placeActionStyles.tooltip} aria-hidden="true">
          장소 정보 · 새 창
        </span>
      )}
      {!isCompact && (
        <p className={styles.small}>{place.address || "주소 정보 없음"}</p>
      )}
    </div>
  );
}
