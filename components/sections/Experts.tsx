"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";
import { MotionFadeUp } from "../ui/MotionFadeUp";
import { ExpertCard } from "../experts/ExpertCard";
import {
  REGION_LABEL,
  SPECIALTY_LABEL,
  experts,
  type Region,
  type Specialty,
} from "@/lib/data/experts";

const REGIONS: ("all" | Region)[] = [
  "all",
  "europe",
  "asia",
  "americas",
  "oceania",
];

const SPECIALTIES: ("all" | Specialty)[] = [
  "all",
  "food",
  "nature",
  "history",
  "kids",
  "wellness",
];

export function Experts() {
  const [region, setRegion] = useState<"all" | Region>("all");
  const [specialty, setSpecialty] = useState<"all" | Specialty>("all");

  const filtered = useMemo(() => {
    return experts.filter((e) => {
      const r = region === "all" || e.region === region;
      const s = specialty === "all" || e.specialties.includes(specialty);
      return r && s;
    });
  }, [region, specialty]);

  return (
    <section id="experts" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="현지 전문가"
          title={
            <>
              그 도시에서 살아본 사람만
              <br /> 알려줄 수 있는 일정
            </>
          }
          subtitle="평균 거주 9년차, 가족 여행 큐레이션을 전문으로 하는 폰텐 전문가들을 만나보세요."
        />

        {/* 필터 */}
        <MotionFadeUp className="mt-12">
          <div className="rounded-2xl border border-line bg-cream p-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-medium tracking-wide text-muted">
                지역
              </span>
              <div className="flex flex-wrap gap-2">
                {REGIONS.map((r) => (
                  <button
                    key={r}
                    onClick={() => setRegion(r)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                      region === r
                        ? "bg-ink text-cream"
                        : "bg-white text-ink/70 border border-line hover:border-ink/40"
                    }`}
                  >
                    {REGION_LABEL[r]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-medium tracking-wide text-muted">
                전문
              </span>
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpecialty(s)}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors ${
                      specialty === s
                        ? "bg-coral text-white"
                        : "bg-white text-ink/70 border border-line hover:border-coral/50"
                    }`}
                  >
                    {s === "all" ? "전체" : SPECIALTY_LABEL[s]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </MotionFadeUp>

        {/* 카드 */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e, i) => (
            <MotionFadeUp key={e.id} delay={(i % 3) * 0.06}>
              <ExpertCard expert={e} />
            </MotionFadeUp>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center text-muted">
            조건에 맞는 전문가를 찾고 있어요. 잠시 후 새로운 전문가를 만나보실 수
            있습니다.
          </div>
        )}

        <div className="mt-12 flex justify-center">
          <Button href="#cta" variant="ghost" size="lg">
            우리 가족에 맞는 전문가 추천받기 <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
