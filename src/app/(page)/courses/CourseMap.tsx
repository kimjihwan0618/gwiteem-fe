"use client";

import { BrandLoading } from "@/components/ui/BrandLoading";
import { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useMapSDK } from "./hooks/map";
import type { CoursePlace } from "./type";
import type { KakaoMap } from "./type/kakao";
import { mapMarker, styles } from "./styles";
import type { Directions } from "./type/directions";

export function CourseMap({
  places,
  selectedIndex = -1,
  focusRequest = 0,
  onSelect,
  routePaths,
  routeTypes,
  isTransit = false,
}: {
  places: CoursePlace[];
  selectedIndex?: number;
  focusRequest?: number;
  onSelect?: (index: number) => void;
  routePaths?: Directions["paths"];
  routeTypes?: Directions["pathTypes"];
  isTransit?: boolean;
}) {
  const sdk = useMapSDK();
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<KakaoMap | null>(null);
  const callbacks = useRef({ onSelect });
  useEffect(() => {
    callbacks.current = { onSelect };
  }, [onSelect]);
  const coordinateKey = places
    .map((p) => `${p.latitude},${p.longitude}`)
    .join(";");
  useEffect(() => {
    if (!sdk.data || !element.current) return;
    const maps = sdk.data.maps;
    const instance = new maps.Map(element.current, {
      center: new maps.LatLng(37.5665, 126.978),
      level: 5,
    });
    map.current = instance;
    const observer = new ResizeObserver(() => instance.relayout());
    observer.observe(element.current);
    return () => {
      observer.disconnect();
      map.current = null;
    };
  }, [sdk.data]);
  useEffect(() => {
    if (!map.current || !sdk.data || !coordinateKey) return;
    const bounds = new sdk.data.maps.LatLngBounds();
    coordinateKey.split(";").forEach((pair) => {
      const [lat, lng] = pair.split(",").map(Number);
      bounds.extend(new sdk.data!.maps.LatLng(lat, lng));
    });
    map.current.setBounds(bounds);
  }, [coordinateKey, sdk.data]);
  useEffect(() => {
    if (!map.current || !sdk.data) return;
    const maps = sdk.data.maps;
    const instance = map.current;
    const path = places.map((p) => new maps.LatLng(p.latitude, p.longitude));
    const overlays = places.map((place, index) => {
      const button = document.createElement("button");
      button.type = "button";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 44 56");
      svg.setAttribute("width", "44");
      svg.setAttribute("height", "56");
      svg.setAttribute("aria-hidden", "true");
      const sole = document.createElementNS(svg.namespaceURI, "path");
      sole.setAttribute(
        "d",
        "M21 3C12 3 7 11 7 20c0 7 3 13 8 17l16-5c3-6 6-12 6-18C37 7 30 2 21 3Zm-5 38 15-5 1 8c1 5-2 9-7 10-5 1-9-2-9-7Z",
      );
      sole.setAttribute("fill", "currentColor");
      sole.setAttribute("stroke", "var(--color-surface)");
      sole.setAttribute("stroke-width", "2");
      sole.setAttribute("stroke-linejoin", "round");
      const number = document.createElementNS(svg.namespaceURI, "text");
      number.setAttribute("x", "22");
      number.setAttribute("y", "23");
      number.setAttribute("text-anchor", "middle");
      number.setAttribute("dominant-baseline", "middle");
      number.setAttribute("fill", "var(--color-surface)");
      number.setAttribute("font-size", "14");
      number.setAttribute("font-weight", "700");
      number.textContent = String(index + 1);
      svg.append(sole, number);
      button.append(svg);
      button.className = mapMarker({ active: index === selectedIndex });
      button.setAttribute("aria-label", `${index + 1}. ${place.name}`);
      button.title = `${index + 1}. ${place.name}${index === 0 ? " · 출발" : index === places.length - 1 ? " · 도착" : ""}`;
      button.setAttribute("aria-pressed", String(index === selectedIndex));
      button.onclick = (event) => {
        event.stopPropagation();
        instance.panTo(path[index]);
        callbacks.current.onSelect?.(index);
      };
      return new maps.CustomOverlay({
        map: instance,
        position: path[index],
        content: button,
        yAnchor: 1,
        zIndex: index === selectedIndex ? 3 : 2,
      });
    });
    return () => {
      overlays.forEach((overlay) => overlay.setMap(null));
    };
  }, [places, selectedIndex, sdk.data]);
  useEffect(() => {
    if (!sdk.data || !map.current || !routePaths?.length) return;
    const maps = sdk.data.maps;
    const bounds = new maps.LatLngBounds();
    const lines = routePaths.map((points, index) => {
      const isWalking = isTransit && routeTypes?.[index] === "WALKING";
      const path = points.map(([lng, lat]) => {
        const point = new maps.LatLng(lat, lng);
        bounds.extend(point);
        return point;
      });
      return new maps.Polyline({
        map: map.current!,
        path,
        strokeWeight: isWalking ? 4 : 6,
        strokeColor: isWalking ? "#228259" : "#526db5",
        strokeOpacity: 0.9,
        strokeStyle: isWalking ? "shortdash" : "solid",
      });
    });
    map.current.setBounds(bounds);
    return () => lines.forEach((line) => line.setMap(null));
  }, [routePaths, routeTypes, isTransit, sdk.data]);
  const selectedPlace = places[selectedIndex];
  const selectedLatitude = selectedPlace?.latitude;
  const selectedLongitude = selectedPlace?.longitude;
  useEffect(() => {
    if (
      !map.current ||
      !sdk.data ||
      selectedLatitude == null ||
      selectedLongitude == null
    )
      return;
    // 상세 화면은 첫 진입 시 전체 경로를 유지하고 사용자가 포인트를 누르면 이동한다.
    if (focusRequest === 0) return;
    map.current.panTo(
      new sdk.data.maps.LatLng(selectedLatitude, selectedLongitude),
    );
  }, [selectedLatitude, selectedLongitude, focusRequest, sdk.data, routePaths]);
  if (sdk.isPending)
    return (
      <div className={styles.loading} role="status">
        <BrandLoading compact label="지도를 불러오는 중이에요" />
      </div>
    );
  if (sdk.isError)
    return (
      <div className={styles.mapFallback}>
        <MapPin size={28} />
        <p>{sdk.error.message}</p>
        <Button variant="secondary" onClick={() => void sdk.refetch()}>
          지도 다시 연결
        </Button>
      </div>
    );
  return (
    <div className={styles.stack}>
      <div
        ref={element}
        className={styles.mapCanvas}
        aria-label="코스 장소 지도"
      />
      {isTransit && !!routePaths?.length && (
        <div className={styles.actions} aria-label="경로 색상 안내">
          <span className={styles.inline}>
            <span className={styles.transitLine} />
            버스·지하철
          </span>
          <span className={styles.inline}>
            <span className={styles.walkLine} />
            도보
          </span>
        </div>
      )}
    </div>
  );
}
