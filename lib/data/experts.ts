export type Region = "europe" | "asia" | "americas" | "oceania";
export type Specialty = "food" | "nature" | "history" | "kids" | "wellness";

export type Expert = {
  id: string;
  name: string;
  city: string;
  country: string;
  region: Region;
  yearsLocal: number;
  bio: string;
  languages: string[];
  specialties: Specialty[];
  tags: string[];
  tone: "warm" | "sage" | "mustard" | "dawn";
  initial: string;
};

export const REGION_LABEL: Record<Region | "all", string> = {
  all: "전체",
  europe: "유럽",
  asia: "아시아",
  americas: "아메리카",
  oceania: "오세아니아",
};

export const SPECIALTY_LABEL: Record<Specialty, string> = {
  food: "미식",
  nature: "자연",
  history: "역사·문화",
  kids: "키즈프렌들리",
  wellness: "웰니스",
};

export const experts: Expert[] = [
  {
    id: "minji-paris",
    name: "이민지",
    city: "파리",
    country: "프랑스",
    region: "europe",
    yearsLocal: 12,
    bio: "두 아이를 파리에서 키우며 매일을 동네처럼 안내합니다.",
    languages: ["한국어", "프랑스어", "영어"],
    specialties: ["food", "kids"],
    tags: ["3대 여행", "유아 동반", "미식"],
    tone: "warm",
    initial: "민",
  },
  {
    id: "hyunwoo-kyoto",
    name: "박현우",
    city: "교토",
    country: "일본",
    region: "asia",
    yearsLocal: 9,
    bio: "료칸과 골목 다방, 사찰의 계절을 따라가는 여행을 짭니다.",
    languages: ["한국어", "일본어"],
    specialties: ["history", "wellness"],
    tags: ["조부모 동반", "느린 여행"],
    tone: "sage",
    initial: "현",
  },
  {
    id: "soyeon-chiangmai",
    name: "정소연",
    city: "치앙마이",
    country: "태국",
    region: "asia",
    yearsLocal: 7,
    bio: "아이들이 좋아하는 농장 체험과 산속 카페를 잘 압니다.",
    languages: ["한국어", "영어", "태국어"],
    specialties: ["kids", "nature"],
    tags: ["유아 동반", "체험"],
    tone: "mustard",
    initial: "소",
  },
  {
    id: "junseo-rome",
    name: "이준서",
    city: "로마",
    country: "이탈리아",
    region: "europe",
    yearsLocal: 14,
    bio: "역사 전공 가이드. 아이도 어른도 빠져드는 이야기로 안내합니다.",
    languages: ["한국어", "이탈리아어", "영어"],
    specialties: ["history", "food"],
    tags: ["청소년", "3대 여행"],
    tone: "dawn",
    initial: "준",
  },
  {
    id: "jiwon-vancouver",
    name: "최지원",
    city: "밴쿠버",
    country: "캐나다",
    region: "americas",
    yearsLocal: 11,
    bio: "산과 바다, 그리고 아이 손잡고 걷기 좋은 길을 모읍니다.",
    languages: ["한국어", "영어"],
    specialties: ["nature", "kids"],
    tags: ["자연", "유아 동반"],
    tone: "sage",
    initial: "지",
  },
  {
    id: "yuri-lisbon",
    name: "한유리",
    city: "리스본",
    country: "포르투갈",
    region: "europe",
    yearsLocal: 6,
    bio: "골목과 트램, 노을. 가족이 천천히 걷는 리스본을 만들어요.",
    languages: ["한국어", "포르투갈어", "영어"],
    specialties: ["food", "history"],
    tags: ["감성", "느린 여행"],
    tone: "warm",
    initial: "유",
  },
  {
    id: "minho-sydney",
    name: "강민호",
    city: "시드니",
    country: "호주",
    region: "oceania",
    yearsLocal: 10,
    bio: "해변과 동물원, 아이 체력에 맞춘 동선이 자신 있어요.",
    languages: ["한국어", "영어"],
    specialties: ["nature", "kids"],
    tags: ["유아 동반", "자연"],
    tone: "dawn",
    initial: "민",
  },
  {
    id: "seoyeon-bali",
    name: "이서연",
    city: "발리",
    country: "인도네시아",
    region: "asia",
    yearsLocal: 8,
    bio: "온 가족이 쉬어가는 빌라와 키즈 클래스를 큐레이션합니다.",
    languages: ["한국어", "영어", "인도네시아어"],
    specialties: ["wellness", "kids"],
    tags: ["3대 여행", "휴양"],
    tone: "mustard",
    initial: "서",
  },
];
