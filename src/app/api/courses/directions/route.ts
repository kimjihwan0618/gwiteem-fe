import { NextResponse } from "next/server";
import { z } from "zod";
import {
  directionsInputSchema,
  directionsResponseSchema,
} from "@/app/(page)/courses/type/directions";

const properties = z.object({
  totalDistance: z.number().nonnegative(),
  totalTime: z.number().nonnegative(),
  transfers: z.number().nonnegative().optional(),
  fare: z.object({ value: z.number().nonnegative().optional() }).optional(),
});
const step = z.object({
  properties: z.object({
    guidance: z.string().optional(),
    type: z.string().optional(),
    distance: z.number().nonnegative().optional(),
    time: z.number().nonnegative().optional(),
    stops: z.array(z.object({ name: z.string() })).optional(),
    vehicles: z
      .array(z.object({ name: z.string(), type: z.string().optional() }))
      .optional(),
  }),
  path: z
    .object({ points: z.array(z.tuple([z.number(), z.number()])) })
    .optional(),
});
const walking = z.object({
  properties,
  legs: z.array(z.object({ steps: z.array(step) })),
});
const traffic = z.object({ properties, steps: z.array(step) });
const responseSchema = z.object({
  status: z.string(),
  route: walking.optional(),
  routes: z.array(traffic).optional(),
});
const failure = (message: string, status: number) =>
  NextResponse.json({ success: false, error: { message } }, { status });

const carResponseSchema = z.object({
  routes: z.array(
    z.object({
      result_code: z.number(),
      summary: z
        .object({
          distance: z.number().nonnegative(),
          duration: z.number().nonnegative(),
          fare: z.object({ toll: z.number().nonnegative() }).optional(),
        })
        .optional(),
      sections: z
        .array(
          z.object({
            roads: z.array(
              z.object({
                vertexes: z
                  .array(z.number())
                  .refine((values) => values.length % 2 === 0),
              }),
            ),
          }),
        )
        .optional(),
    }),
  ),
});

export async function GET(request: Request) {
  return getDirections(request);
}

const options = {
  car: [
    { value: "RECOMMEND", label: "추천" },
    { value: "TIME", label: "최단시간" },
    { value: "DISTANCE", label: "최단거리" },
  ],
  walk: [
    { value: "BROAD_FIRST", label: "큰길우선" },
    { value: "SHORTEST", label: "최단거리" },
    { value: "ACCESSIBLE", label: "편안한길" },
  ],
  bicycle: [
    { value: "BIKE_ONLY", label: "자전거도로우선" },
    { value: "SHORTEST", label: "최단거리" },
    { value: "ACCESSIBLE", label: "편안한길" },
  ],
};
async function getDirections(
  request: Request,
  option?: { value: string; label: string },
): Promise<Response> {
  const input = directionsInputSchema.safeParse(
    Object.fromEntries(new URL(request.url).searchParams),
  );
  if (!input.success) return failure("출발지와 도착지를 확인해 주세요.", 400);
  const key = process.env.KAKAO_MAP_REST_API_KEY?.trim();
  if (!key) return failure("경로 조회를 사용할 수 없습니다.", 503);
  const { mode, ...coordinates } = input.data;
  if (mode !== "traffic" && !option) {
    const responses = await Promise.all(
      options[mode].map(async (item) => {
        const response = await getDirections(request, item);
        const parsed = z
          .object({ data: directionsResponseSchema })
          .safeParse(await response.json());
        return { label: item.label, parsed, status: response.status };
      }),
    );
    const routes = responses.flatMap((item) =>
      item.parsed.success ? item.parsed.data.data.routes : [],
    );
    if (!routes.length)
      return failure(
        "경로를 불러오지 못했습니다. 다시 시도해 주세요.",
        responses.some((item) => item.status === 429) ? 429 : 502,
      );
    return NextResponse.json(
      {
        success: true,
        data: {
          routes,
          unavailableOptions: responses
            .filter((item) => !item.parsed.success)
            .map((item) => item.label),
        },
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  const params = new URLSearchParams({
    input_coord: "WGS84",
    output_coord: "WGS84",
  });
  Object.entries(coordinates).forEach(([name, value]) =>
    params.set(name, String(value)),
  );
  if (option && mode !== "car") params.set("route_mode", option.value);
  try {
    const carParams = new URLSearchParams({
      origin: `${coordinates.start_x},${coordinates.start_y}`,
      destination: `${coordinates.end_x},${coordinates.end_y}`,
      alternatives: "true",
      priority: option?.value ?? "RECOMMEND",
      summary: "false",
    });
    const response = await fetch(
      mode === "car"
        ? `https://apis-navi.kakaomobility.com/v1/directions?${carParams}`
        : `https://dapi.kakao.com/v2/routing/${mode === "traffic" ? "publictraffic" : mode}?${params}`,
      {
        headers: { Authorization: `KakaoAK ${key}` },
        cache: "no-store",
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(15000)]),
      },
    );
    if (!response.ok)
      return failure(
        response.status === 429
          ? "요청이 많습니다. 잠시 후 다시 시도해 주세요."
          : "경로를 불러오지 못했습니다.",
        response.status === 429 ? 429 : 502,
      );
    const body: unknown = await response.json();
    if (mode === "car") {
      const parsed = carResponseSchema.safeParse(body);
      if (!parsed.success)
        return failure("경로 정보를 확인할 수 없습니다.", 502);
      const result = directionsResponseSchema.safeParse({
        routes: parsed.data.routes
          .filter((route) => route.result_code === 0 && route.summary)
          .map((route, index) => ({
            label: `${option?.label ?? "추천"}${index ? ` · 대안 ${index}` : ""}`,
            distance: route.summary!.distance,
            duration: route.summary!.duration,
            toll: route.summary!.fare?.toll,
            paths: (route.sections ?? [])
              .flatMap((section) =>
                section.roads.map((road) => {
                  const points: [number, number][] = [];
                  for (let i = 0; i < road.vertexes.length; i += 2) {
                    points.push([road.vertexes[i], road.vertexes[i + 1]]);
                  }
                  return points;
                }),
              )
              .filter((points) => points.length >= 2),
            guidance: [],
            steps: [],
          })),
      });
      if (!result.success)
        return failure("이 구간의 자동차 경로를 찾을 수 없습니다.", 404);
      return NextResponse.json(
        { success: true, data: result.data },
        { headers: { "Cache-Control": "no-store" } },
      );
    }
    const parsed = responseSchema.safeParse(body);
    if (!parsed.success) return failure("경로 정보를 확인할 수 없습니다.", 502);
    if (parsed.data.status !== "OK")
      return failure("이 구간의 경로를 찾을 수 없습니다.", 404);
    const routes =
      mode === "traffic"
        ? (parsed.data.routes ?? [])
        : parsed.data.route
          ? [parsed.data.route]
          : [];
    const result = directionsResponseSchema.safeParse({
      routes: routes.map((route) => {
        const steps =
          "legs" in route
            ? route.legs.flatMap((leg) => leg.steps)
            : route.steps;
        return {
          label: option?.label,
          distance: route.properties.totalDistance,
          duration: route.properties.totalTime,
          transfers: route.properties.transfers,
          fare: route.properties.fare?.value,
          paths: steps
            .map((item) => item.path?.points ?? [])
            .filter((points) => points.length >= 2),
          pathTypes: steps
            .filter((item) => (item.path?.points.length ?? 0) >= 2)
            .map(
              (item) =>
                item.properties.type ??
                (mode === "bicycle" ? "BICYCLE" : "WALKING"),
            ),
          guidance: steps.flatMap((item) =>
            item.properties.guidance ? [item.properties.guidance] : [],
          ),
          steps: steps.map(({ properties: item }) => ({
            guidance: item.guidance ?? "",
            type: item.type ?? (mode === "bicycle" ? "BICYCLE" : "WALKING"),
            distance: item.distance,
            duration: item.time,
            stops: item.stops?.map((stop) => stop.name) ?? [],
            vehicles:
              item.vehicles?.map((vehicle) =>
                [vehicle.type, vehicle.name].filter(Boolean).join(" "),
              ) ?? [],
          })),
        };
      }),
    });
    if (!result.success) return failure("표시할 경로가 없습니다.", 404);
    if (mode === "traffic") {
      const walks = new Map<string, Promise<z.infer<typeof walking> | null>>();
      const getWalk = (start: number[], end: number[]) => {
        const query = new URLSearchParams({
          start_x: String(start[0]),
          start_y: String(start[1]),
          end_x: String(end[0]),
          end_y: String(end[1]),
          input_coord: "WGS84",
          output_coord: "WGS84",
        });
        const cacheKey = query.toString();
        if (!walks.has(cacheKey))
          walks.set(
            cacheKey,
            (async () => {
              try {
                const response = await fetch(
                  `https://dapi.kakao.com/v2/routing/walk?${query}`,
                  {
                    headers: { Authorization: `KakaoAK ${key}` },
                    cache: "no-store",
                    signal: AbortSignal.any([
                      request.signal,
                      AbortSignal.timeout(5000),
                    ]),
                  },
                );
                if (!response.ok) return null;
                const parsed = responseSchema.safeParse(await response.json());
                return parsed.success && parsed.data.status === "OK"
                  ? (parsed.data.route ?? null)
                  : null;
              } catch {
                return null;
              }
            })(),
          );
        return walks.get(cacheKey)!;
      };
      // 동일한 정류장의 도보 조회를 재사용하고 동시 외부 요청 수를 제한한다.
      for (let offset = 0; offset < result.data.routes.length; offset += 2) {
        await Promise.all(
          result.data.routes.slice(offset, offset + 2).map(async (route) => {
            const endpoints = [
              {
                before: true,
                start: [coordinates.start_x, coordinates.start_y],
                end: route.paths[0][0],
              },
              {
                before: false,
                start: route.paths.at(-1)!.at(-1)!,
                end: [coordinates.end_x, coordinates.end_y],
              },
            ];
            await Promise.all(
              endpoints.map(async ({ before, start, end }) => {
                const edge = before ? route.steps[0] : route.steps.at(-1);
                if (edge?.type === "WALKING") return;
                // 좌표가 사실상 같으면 불필요한 길찾기를 요청하지 않는다.
                if (
                  Math.abs(start[0] - end[0]) < 0.00001 &&
                  Math.abs(start[1] - end[1]) < 0.00001
                )
                  return;
                const walk = await getWalk(start, end);
                const walkStep = {
                  type: "WALKING",
                  guidance: before
                    ? "승차 정류장까지 도보"
                    : "도착 장소까지 도보",
                  distance: walk?.properties.totalDistance,
                  duration: walk?.properties.totalTime,
                  stops: [],
                  vehicles: [],
                };
                const paths =
                  walk?.legs.flatMap((leg) =>
                    leg.steps.flatMap((step) =>
                      step.path && step.path.points.length >= 2
                        ? [step.path.points]
                        : [],
                    ),
                  ) ?? [];
                if (before) {
                  route.steps.unshift(walkStep);
                  route.paths.unshift(...paths);
                  route.pathTypes.unshift(...paths.map(() => "WALKING"));
                } else {
                  route.steps.push(walkStep);
                  route.paths.push(...paths);
                  route.pathTypes.push(...paths.map(() => "WALKING"));
                }
              }),
            );
          }),
        );
      }
    }
    return NextResponse.json(
      { success: true, data: result.data },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return failure("경로 조회에 실패했습니다. 다시 시도해 주세요.", 502);
  }
}
