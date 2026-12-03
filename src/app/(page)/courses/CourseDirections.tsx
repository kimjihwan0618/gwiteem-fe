"use client";
import { useState } from "react";
import { Bike, Bus, Car, Footprints, TrainFront } from "lucide-react";
import type { CoursePlace } from "./type";
import type { Directions, RouteMode } from "./type/directions";
import { styles, stopButton } from "./styles";
import { Button } from "@/components/ui/Button";
import { useDirections } from "./hooks/directions";
import { CourseMap } from "./CourseMap";

const modes = [
  { value: "walk", label: "도보", icon: Footprints },
  { value: "traffic", label: "대중교통", icon: Bus },
  { value: "bicycle", label: "자전거", icon: Bike },
  { value: "car", label: "자동차", icon: Car },
] as const;
const minutes = (seconds: number) => {
  const total = Math.ceil(seconds / 60);
  return total >= 60
    ? `${Math.floor(total / 60)}시간 ${total % 60}분`
    : `${total}분`;
};
const distance = (meters: number) =>
  meters < 1000 ? `${Math.round(meters)}m` : `${(meters / 1000).toFixed(1)}km`;
const PREVIEW_COUNT = 3;
const vehicleSummary = (names: string[]) =>
  names.slice(0, PREVIEW_COUNT).join(" / ") +
  (names.length > PREVIEW_COUNT ? ` 외 ${names.length - PREVIEW_COUNT}개` : "");

function TransitWalks({ steps }: { steps: Directions["steps"] }) {
  const first = steps.findIndex(
    (step) => step.type === "BUS" || step.type === "SUBWAY",
  );
  const last = steps.findLastIndex(
    (step) => step.type === "BUS" || step.type === "SUBWAY",
  );
  if (first < 0) return null;
  const sections = [
    { label: "승차 전 도보", steps: steps.slice(0, first) },
    { label: "환승 도보", steps: steps.slice(first + 1, last) },
    { label: "하차 후 도보", steps: steps.slice(last + 1) },
  ];
  return (
    <span className={styles.routeMeta}>
      {sections.map((section) => {
        const walking = section.steps.filter((step) => step.type === "WALKING");
        if (!walking.length) return null;
        const meters = walking.every((step) => step.distance !== undefined)
          ? walking.reduce((sum, step) => sum + (step.distance ?? 0), 0)
          : undefined;
        const seconds = walking.every((step) => step.duration !== undefined)
          ? walking.reduce((sum, step) => sum + (step.duration ?? 0), 0)
          : undefined;
        return (
          <span key={section.label} className={styles.walkSummary}>
            {section.label}{" "}
            {meters !== undefined ? distance(meters) : "거리 정보 없음"}
            {seconds !== undefined && ` · ${minutes(seconds)}`}
          </span>
        );
      })}
    </span>
  );
}

function TransitVehicles({
  names,
  fallback,
}: {
  names: string[];
  fallback: string;
}) {
  return (
    <div>
      <p className={styles.placeTitle}>
        {names.length ? names.slice(0, PREVIEW_COUNT).join(" / ") : fallback}
      </p>
      {names.length > PREVIEW_COUNT && (
        <details className={styles.small}>
          <summary className={styles.routeStops}>
            노선 {names.length - PREVIEW_COUNT}개 더보기
          </summary>
          <p>{names.slice(PREVIEW_COUNT).join(" / ")}</p>
        </details>
      )}
    </div>
  );
}

export function CourseDirections({
  places,
  selectedIndex,
  focusRequest,
  onSelect,
}: {
  places: CoursePlace[];
  selectedIndex?: number;
  focusRequest?: number;
  onSelect?: (index: number) => void;
}) {
  const [segment, setSegment] = useState(0);
  const [mode, setMode] = useState<RouteMode | null>(null);
  const [choice, setChoice] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const index = Math.min(segment, Math.max(0, places.length - 2));
  const from = places[index];
  const to = places[index + 1];
  const query = useDirections(from, to, mode);
  const routes = mode && !query.isError ? query.data?.data.routes : undefined;
  const route = routes?.[choice] ?? routes?.[0];
  return (
    <div className={styles.stack}>
      <CourseMap
        places={places}
        selectedIndex={selectedIndex}
        focusRequest={focusRequest}
        onSelect={onSelect}
        routePaths={to ? route?.paths : undefined}
        routeTypes={to ? route?.pathTypes : undefined}
        isTransit={mode === "traffic"}
      />
      {from && to && (
        <section className={styles.directions} aria-label="구간 길찾기">
          <label className={styles.label}>
            이동 구간
            <select
              className={styles.input}
              value={index}
              onChange={(event) => {
                setSegment(Number(event.target.value));
                setChoice(0);
                setExpanded(false);
              }}
            >
              {places.slice(0, -1).map((place, i) => (
                <option
                  key={`${place.provider_id}-${places[i + 1].provider_id}`}
                  value={i}
                >
                  {i + 1}. {place.name} → {i + 2}. {places[i + 1].name}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.actions}>
            {modes.map(({ value, label, icon: Icon }) => (
              <Button
                key={value}
                size="sm"
                variant={mode === value ? "primary" : "secondary"}
                aria-pressed={mode === value}
                isPending={mode === value && query.isFetching}
                onClick={() => {
                  setMode(value);
                  setChoice(0);
                  setExpanded(false);
                }}
              >
                <Icon size={15} />
                {label}
              </Button>
            ))}
            {mode && (
              <Button size="sm" variant="ghost" onClick={() => setMode(null)}>
                닫기
              </Button>
            )}
          </div>
          {mode &&
            (query.isPending ? (
              <p className={styles.loading} role="status">
                경로 조회 중…
              </p>
            ) : query.isError ? (
              <div role="alert" className={styles.actions}>
                <p className={styles.error}>{query.error.message}</p>
                <Button variant="ghost" onClick={() => void query.refetch()}>
                  다시 시도
                </Button>
              </div>
            ) : (
              route && (
                <div className={styles.routeResults}>
                  <p className={styles.small}>경로 {routes?.length}개</p>
                  {!!query.data?.data.unavailableOptions.length && (
                    <p role="status" className={styles.small}>
                      {query.data.data.unavailableOptions.join(", ")} 경로를
                      불러오지 못했어요.
                    </p>
                  )}
                  <div className={styles.list} aria-label="경로 선택">
                    {(mode === "traffic" && !expanded
                      ? routes?.slice(0, PREVIEW_COUNT)
                      : routes
                    )?.map((item, i) => (
                      <button
                        key={i}
                        type="button"
                        className={stopButton({ active: item === route })}
                        aria-pressed={item === route}
                        onClick={() => setChoice(i)}
                      >
                        <span className={styles.routeSummary}>
                          <strong>{minutes(item.duration)}</strong>
                          <span className={styles.small}>
                            {item.label ?? `경로 ${i + 1}`}
                          </span>
                        </span>
                        <span className={styles.routeMeta}>
                          {distance(item.distance)}
                          {item.toll !== undefined &&
                            ` · 통행료 ${item.toll.toLocaleString("ko-KR")}원`}
                          {item.transfers !== undefined &&
                            ` · 환승 ${item.transfers}회`}
                          {item.fare !== undefined &&
                            ` · ${item.fare.toLocaleString("ko-KR")}원`}
                        </span>
                        {mode === "traffic" && (
                          <TransitWalks steps={item.steps} />
                        )}
                        {mode === "traffic" && (
                          <span className={styles.routeMeta}>
                            {item.steps
                              .map(
                                (step) =>
                                  vehicleSummary(step.vehicles) ||
                                  (step.type === "WALKING"
                                    ? "도보"
                                    : step.type === "BICYCLE"
                                      ? "자전거"
                                      : step.guidance),
                              )
                              .filter(Boolean)
                              .join(" → ")}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                  {mode === "traffic" &&
                    routes &&
                    routes.length > PREVIEW_COUNT && (
                      <Button
                        size="sm"
                        variant="ghost"
                        aria-expanded={expanded}
                        onClick={() => {
                          if (expanded && choice >= PREVIEW_COUNT) setChoice(0);
                          setExpanded(!expanded);
                        }}
                      >
                        {expanded
                          ? "경로 접기"
                          : `경로 ${routes.length - PREVIEW_COUNT}개 더보기`}
                      </Button>
                    )}
                  {mode === "traffic" && (
                    <ol
                      className={styles.routeTimeline}
                      aria-label="상세 이동 경로"
                    >
                      <li className={styles.routeStep}>
                        <span className={styles.number}>출발</span>
                        <strong>{from.name}</strong>
                      </li>
                      {route.steps.map((step, i) => {
                        const Icon =
                          step.type === "BUS"
                            ? Bus
                            : step.type === "SUBWAY"
                              ? TrainFront
                              : step.type === "BICYCLE"
                                ? Bike
                                : Footprints;
                        return (
                          <li key={i} className={styles.routeStep}>
                            <span className={styles.number}>
                              <Icon size={17} />
                            </span>
                            <div className={styles.grow}>
                              <TransitVehicles
                                key={`${index}-${choice}-${i}-${step.vehicles.join(",")}`}
                                names={step.vehicles}
                                fallback={step.guidance || "도보 이동"}
                              />
                              <p className={styles.small}>
                                {step.duration !== undefined &&
                                  minutes(step.duration)}
                                {step.distance !== undefined &&
                                  ` · ${distance(step.distance)}`}
                              </p>
                              {step.stops.length > 0 && (
                                <details className={styles.small}>
                                  <summary className={styles.routeStops}>
                                    {step.stops[0]} → {step.stops.at(-1)} ·
                                    정류장 {step.stops.length}개
                                  </summary>
                                  <ol>
                                    {step.stops.map((stop, j) => (
                                      <li key={j}>{stop}</li>
                                    ))}
                                  </ol>
                                </details>
                              )}
                            </div>
                          </li>
                        );
                      })}
                      <li className={styles.routeStep}>
                        <span className={styles.number}>도착</span>
                        <strong>{to.name}</strong>
                      </li>
                    </ol>
                  )}
                </div>
              )
            ))}
        </section>
      )}
    </div>
  );
}
