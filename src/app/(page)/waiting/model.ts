import { z } from "zod";
export const kinds = ["공공시설 예약", "문화행사", "장소 혼잡도"] as const;
export const paths = ["reservations", "events", "crowds"] as const;
export function pathFor(kind: Rule["kind"]) {
  return "/waiting/" + paths[kinds.indexOf(kind)];
}
export const seoul = "서울특별시";
export const regions = [
  seoul,
  "부산광역시",
  "대구광역시",
  "인천광역시",
  "광주광역시",
  "대전광역시",
  "울산광역시",
  "세종특별자치시",
  "경기도",
  "강원특별자치도",
  "충청북도",
  "충청남도",
  "전북특별자치도",
  "전라남도",
  "경상북도",
  "경상남도",
  "제주특별자치도",
];
export const districts =
  "서울 전체 강남구 강동구 강북구 강서구 관악구 광진구 구로구 금천구 노원구 도봉구 동대문구 동작구 마포구 서대문구 서초구 성동구 성북구 송파구 양천구 영등포구 용산구 은평구 종로구 중구 중랑구".split(
    " ",
  );
export const intervals = [5, 15, 30, 60] as const;
const rule = z.object({
  id: z.string(),
  kind: z.enum(kinds),
  active: z.boolean(),
  region: z.literal(seoul).default(seoul),
  area: z.string(),
  category: z.string(),
  keyword: z.string(),
  when: z.string(),
  fee: z.string(),
  place: z.string(),
  level: z.string(),
  days: z.string(),
  start: z.string(),
  end: z.string(),
  channel: z.string(),
  recipientId: z.number().int().positive().optional(),
  limit: z.number().int().positive().max(10),
  interval: z.literal(intervals).default(30),
  once: z.boolean(),
  until: z.string(),
  history: z.array(
    z.object({ at: z.number(), message: z.string(), channel: z.string() }),
  ),
});
export const rulesSchema = z.array(rule);
export type Rule = z.infer<typeof rule>;
export const initial: Rule = {
  id: "",
  kind: kinds[0],
  active: true,
  region: seoul,
  area: districts[0],
  category: "체육시설",
  keyword: "",
  when: "새 공고 발견 시",
  fee: "전체",
  place: "서울숲",
  level: "여유",
  days: "주말",
  start: "12:00",
  end: "18:00",
  channel: "이메일",
  limit: 1,
  interval: 30,
  once: false,
  until: "",
  history: [],
};
export const sources = {
  "공공시설 예약": {
    name: "서울시 공공서비스예약",
    cycle: "매일 갱신",
    url: "https://data.seoul.go.kr/dataList/OA-2271/A/1/datasetView.do",
    note: "접수 전 알림은 미리 확인된 일정에만 적용돼요. 당일 변경이나 취소표는 바로 반영되지 않을 수 있어요.",
  },
  문화행사: {
    name: "서울시 서울문화포털",
    cycle: "하루 1회 갱신",
    url: "https://data.seoul.go.kr/dataList/OA-15486/A/1/datasetView.do",
    note: "조건에 맞는 새 행사가 있을 때만 하루 한 번 모아서 알려드려요.",
  },
  "장소 혼잡도": {
    name: "서울시 실시간 인구데이터",
    cycle: "5분마다 갱신",
    url: "https://data.seoul.go.kr/dataVisual/seoul/guide.do",
    note: "서울시가 지정한 장소의 추정 혼잡도로, 실제 현장과 다를 수 있어요. 같은 상태가 이어지는 동안에는 다시 알리지 않아요.",
  },
};
export function frequency(r: Rule) {
  if (r.kind === kinds[0])
    return r.when === "새 공고 발견 시"
      ? "새 공고 하루 한 번 모아 받기"
      : "접수 일정별 한 번";
  if (r.kind === kinds[1]) return "새 행사 하루 한 번 모아 받기";
  if (r.once) return "한 번만 받고 끄기";
  return (
    "하루 최대 " +
    r.limit +
    "회" +
    (r.limit > 1 ? " · 최소 " + r.interval + "분 간격" : "")
  );
}
export function summary(r: Rule) {
  if (r.kind === kinds[2])
    return (
      r.place + " · " + r.level + " · " + r.days + " " + r.start + "–" + r.end
    );
  return [
    r.area,
    r.category,
    r.keyword.trim(),
    r.kind === kinds[0] ? r.when : r.fee + " · 새 행사",
  ]
    .filter(Boolean)
    .join(" · ");
}
export function day(at: number) {
  return new Date(at - new Date(at).getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}
export function example(now: number): Rule[] {
  return [
    {
      ...initial,
      id: "example-reservation",
      kind: kinds[0],
      area: "송파구",
      keyword: "테니스장",
      when: "접수 30분 전",
      channel: "이메일",
      limit: 2,
      history: [
        {
          at: now,
          message: "송파구 테니스장 접수 시작까지 30분 남았어요.",
          channel: "이메일",
        },
      ],
    },
    {
      ...initial,
      id: "example-event",
      kind: kinds[1],
      area: "성동구",
      category: "전시",
      fee: "무료만",
      active: false,
      history: [
        {
          at: now - 86400000,
          message: "성동구 무료 전시를 새로 찾았어요.",
          channel: "이메일",
        },
      ],
    },
    {
      ...initial,
      id: "example",
      kind: kinds[2],
      limit: 3,
      days: "매일",
      start: "00:00",
      end: "23:59",
      history: [
        { at: now, message: "서울숲 혼잡도 · 여유", channel: "이메일" },
      ],
    },
  ];
}

export function notificationStatus(r: Rule, now: number) {
  const today = day(now);
  const count = r.history.filter((h) => day(h.at) === today).length;
  const crowd = r.kind === kinds[2];
  const scheduled = r.kind === kinds[0] && r.when !== "새 공고 발견 시";
  const limit = crowd && !r.once ? r.limit : 1;
  const reached = !scheduled && count >= limit;
  const remaining =
    crowd && limit > 1 && r.history.length
      ? Math.ceil((r.history[0].at + r.interval * 60000 - now) / 60000)
      : 0;
  const active = r.active && (!r.until || r.until >= today);
  return { count, crowd, limit, reached, remaining, active };
}
