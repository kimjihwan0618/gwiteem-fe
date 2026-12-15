export const queryKeys = {
  waitingPhone: (id: string | number | null) =>
    ["waiting", "phone", id] as const,
  surveys: {
    all: ["surveys"] as const,
    list: (query: string, userId: string | number | null) =>
      ["surveys", "list", query, userId] as const,
    detail: (slug: string, compare: string, userId: string | number | null) =>
      ["surveys", "detail", slug, compare, userId] as const,
  },
  courses: {
    directions: (params: string) => ["course-directions", params] as const,
    map: ["kakao-map-sdk"] as const,
    places: (query: string) => ["kakao-place-search", query] as const,
    all: ["courses"] as const,
    list: (q: string, purpose: string, scope: string, userId: string | null) =>
      ["courses", "list", q, purpose, scope, userId] as const,
    detail: (id: number, userId: string | null) =>
      ["courses", "detail", id, userId] as const,
    comments: (id: number, userId: string | null) =>
      ["courses", "comments", id, userId] as const,
  },
  auth: {
    all: ["auth"] as const,
    session: () => [...queryKeys.auth.all, "session"] as const,
  },
  guest: {
    weather: (latitude?: number, longitude?: number) =>
      ["guest", "weather", latitude, longitude] as const,
    stocks: (
      market: "domestic" | "overseas",
      duration: "1d" | "1w" | "1mo" | "1y",
    ) => ["guest", "stocks", market, duration] as const,
  },
  favorites: {
    all: ["favorites"] as const,
    lists: () => [...queryKeys.favorites.all, "lists"] as const,
  },
  choices: {
    categories: ["choice-categories"] as const,
    all: ["choices"] as const,
    mineAll: ["choices", "mine"] as const,
    likedAll: ["choices", "liked"] as const,
    comments: (questionId: number | null, userId: string | number | null) =>
      [...queryKeys.choices.all, "comments", questionId, userId] as const,
    list: (
      category: string,
      sort: string,
      search: string,
      userId: string | number | null,
    ) =>
      [
        ...queryKeys.choices.all,
        "list",
        category,
        sort,
        search,
        userId,
      ] as const,
    detail: (questionId: number | null) =>
      [...queryKeys.choices.all, "detail", questionId] as const,
    mine: (
      category: string,
      sort: string,
      search: string,
      userId: string | number | null,
    ) =>
      [
        ...queryKeys.choices.all,
        "mine",
        category,
        sort,
        search,
        userId,
      ] as const,
    created: (
      category: string,
      sort: string,
      search: string,
      userId: string | number | null,
    ) =>
      [
        ...queryKeys.choices.all,
        "created",
        category,
        sort,
        search,
        userId,
      ] as const,
    liked: (
      category: string,
      sort: string,
      search: string,
      userId: string | number | null,
    ) =>
      [
        ...queryKeys.choices.all,
        "liked",
        category,
        sort,
        search,
        userId,
      ] as const,
  },
};
