"use client";

import { useState } from "react";
import { Baby, Users, Heart, Backpack } from "lucide-react";
import { Tag } from "../ui/Tag";
import { SectionHeader } from "../ui/SectionHeader";
import { MotionFadeUp } from "../ui/MotionFadeUp";

type Key = "infant" | "teen" | "threegen" | "all";

const types: {
  key: Key;
  icon: typeof Baby;
  title: string;
  desc: string;
  bullets: string[];
  tone: string;
}[] = [
  {
    key: "infant",
    icon: Baby,
    title: "유아·초등 자녀와",
    desc: "짧은 동선과 휴식, 키즈프렌들리 숙소·식사를 우선합니다.",
    bullets: ["1일 4시간 활동 룰", "유모차 동선 체크", "키즈 메뉴 사전 확인"],
    tone: "bg-coral-soft/30",
  },
  {
    key: "teen",
    icon: Backpack,
    title: "청소년 자녀와",
    desc: "체험과 문화 학습 중심으로 자녀의 관심사를 일정에 녹입니다.",
    bullets: ["취향 인터뷰", "체험형 프로그램", "기록·사진 큐레이션"],
    tone: "bg-mustard/25",
  },
  {
    key: "threegen",
    icon: Users,
    title: "3대가 함께",
    desc: "어르신 페이스, 의료·약국 동선, 휠체어/유모차까지 고려합니다.",
    bullets: ["휠체어 동선", "의료 인근 숙소", "쉬어가는 카페"],
    tone: "bg-sage/25",
  },
  {
    key: "all",
    icon: Heart,
    title: "모든 가족",
    desc: "특별한 기념일, 둘만의 여행, 자유로운 가족 모임까지.",
    bullets: ["기념일 큐레이션", "프라이빗 다이닝", "여유 일정"],
    tone: "bg-coral/15",
  },
];

export function FamilyTypes() {
  const [active, setActive] = useState<Key>("infant");
  const current = types.find((t) => t.key === active)!;

  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="어떤 가족이세요?"
          title={
            <>
              가족 유형마다,
              <br /> 일정의 첫 줄이 다릅니다
            </>
          }
          subtitle="가족 구성에 따라 폰텐이 가장 먼저 챙기는 것들이 달라집니다."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
          {/* 탭 카드 */}
          <div className="md:col-span-7 grid grid-cols-2 gap-3 sm:grid-cols-2">
            {types.map((t) => {
              const Icon = t.icon;
              const isActive = t.key === active;
              return (
                <button
                  key={t.key}
                  onClick={() => setActive(t.key)}
                  className={`group rounded-2xl border p-5 text-left transition-all ${
                    isActive
                      ? "border-coral/60 bg-white shadow-soft -translate-y-0.5"
                      : "border-line bg-surface hover:-translate-y-0.5 hover:shadow-soft"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${t.tone}`}
                  >
                    <Icon className="h-5 w-5 text-ink/80" strokeWidth={1.5} />
                  </div>
                  <div className="serif mt-4 text-[18px] text-ink">
                    {t.title}
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">
                    {t.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* 디테일 */}
          <MotionFadeUp className="md:col-span-5" key={current.key}>
            <div className="h-full rounded-2xl border border-line bg-gradient-to-br from-cream to-surface p-7">
              <div className="text-[12.5px] font-medium uppercase tracking-[0.18em] text-coral">
                Curation Focus
              </div>
              <h3 className="serif mt-2 text-[24px] leading-[1.4] text-ink">
                {current.title} 일정에서, 폰텐이 가장 먼저 챙기는 것
              </h3>
              <ul className="mt-6 space-y-3">
                {current.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[15px] text-ink/80"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-coral" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                <Tag tone="coral">1:1 담당</Tag>
                <Tag tone="sage">실시간 케어</Tag>
                <Tag tone="mustard">수정 무제한</Tag>
              </div>
            </div>
          </MotionFadeUp>
        </div>
      </div>
    </section>
  );
}
