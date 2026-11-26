// Design fixtures only. Replace with the course API contract when the feature is built.
export const coursePreviews = [
  {
    slug: "seongsu",
    title: "성수에서 보내는 느긋한 반나절",
    region: "성수",
    purpose: "데이트",
    duration: "약 4시간",
    budget: "1인 3–5만 원",
    description:
      "맛있는 한 끼와 푸른 산책길, 그리고 커피 한 잔. 서두르지 않아 더 좋은 하루를 그려봤어요.",
    places: ["점심 식사", "서울숲 산책", "골목 카페"],
    tips: [
      "골목 식당에서 여유롭게 하루를 시작해요.",
      "나무 그늘을 따라 천천히 걸어보세요.",
      "창가 자리에 앉아 오늘의 이야기를 나눠요.",
    ],
  },
  {
    slug: "yeonnam",
    title: "연남동 골목 산책과 카페",
    region: "연남",
    purpose: "친구",
    duration: "약 3시간",
    budget: "1인 2–4만 원",
    description:
      "골목마다 작은 발견이 있는 동네. 친구와 취향이 닮은 공간을 찾아 걸어보는 코스예요.",
    places: ["동네 책방", "골목 산책", "디저트 카페"],
    tips: [
      "서로에게 어울리는 책을 골라봐요.",
      "목적지 없이 잠깐 돌아가도 좋아요.",
      "달콤한 디저트와 함께 쉬어가요.",
    ],
  },
  {
    slug: "hangang",
    title: "혼자 걷기 좋은 한강 코스",
    region: "한강",
    purpose: "혼자",
    duration: "약 2시간",
    budget: "1인 1만 원 내외",
    description:
      "이어폰을 잠시 내려놓고 바람 소리에 귀 기울이는 시간. 가벼운 발걸음으로 다녀오는 코스예요.",
    places: ["공원 입구", "강변 산책로", "노을 쉼터"],
    tips: [
      "걷기 편한 신발과 물을 챙겨요.",
      "강을 따라 내 속도로 걸어요.",
      "해가 지는 풍경을 잠시 바라봐요.",
    ],
  },
] as const;
