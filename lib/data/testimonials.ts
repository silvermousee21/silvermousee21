export type Testimonial = {
  id: string;
  family: string;
  composition: string;
  destination: string;
  duration: string;
  highlights: string[];
  quote: string;
  tone: "warm" | "sage" | "mustard" | "dawn";
};

export const testimonials: Testimonial[] = [
  {
    id: "kim-tokyo",
    family: "김 가족",
    composition: "3대 8명",
    destination: "도쿄·하코네",
    duration: "5박 6일",
    highlights: ["휠체어 동선", "온천 료칸", "키즈 박물관"],
    quote:
      "어머님 무릎이 걱정이었는데, 일정마다 쉬어가는 카페가 준비돼 있었어요. 사진 보면 다들 웃고 있어요.",
    tone: "sage",
  },
  {
    id: "park-paris",
    family: "박 가족",
    composition: "부부 + 5세, 8세",
    destination: "파리·노르망디",
    duration: "7박 8일",
    highlights: ["베이커리 클래스", "시골 농장", "야간 산책"],
    quote:
      "아이가 처음 만난 외국인 친구와 빵 만든 그날, 저희도 처음으로 진짜 파리를 만난 기분이었어요.",
    tone: "warm",
  },
  {
    id: "lee-bali",
    family: "이 가족",
    composition: "조부모 + 부부 + 6세",
    destination: "발리 우붓",
    duration: "6박 7일",
    highlights: ["빌라 단독풀", "키즈 요가", "전통 무용 관람"],
    quote:
      "할머니께 ‘바다 보러 다시 오자’ 약속드린 첫 가족여행이었어요. 모두에게 다정한 일정이었습니다.",
    tone: "mustard",
  },
  {
    id: "choi-rome",
    family: "최 가족",
    composition: "부부 + 14세 자녀",
    destination: "로마·피렌체",
    duration: "8박 9일",
    highlights: ["청소년 가이드 투어", "쿠킹 클래스", "박물관 우선예약"],
    quote:
      "아이가 ‘다음엔 친구랑 또 오고 싶어요’라고 말해줘서, 부모로서 가장 기뻤던 여행이었어요.",
    tone: "dawn",
  },
];
