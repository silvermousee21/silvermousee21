import { Headphones, MapPinned, NotebookPen, ShieldCheck } from "lucide-react";
import { MotionFadeUp } from "../ui/MotionFadeUp";
import { SectionHeader } from "../ui/SectionHeader";

const steps = [
  {
    icon: Headphones,
    title: "가족 이야기 듣기",
    desc: "구성·체력·관심사·예산까지, 우리 가족만의 변수를 충분히 듣습니다.",
  },
  {
    icon: MapPinned,
    title: "현지 전문가 매칭",
    desc: "지역과 결이 맞는 1:1 담당 전문가를 배정해드립니다.",
  },
  {
    icon: NotebookPen,
    title: "함께 다듬는 일정",
    desc: "초안 → 피드백 → 확정. 마음에 들 때까지 수정 횟수에 제한이 없습니다.",
  },
  {
    icon: ShieldCheck,
    title: "출발 후에도 곁에서",
    desc: "현지 실시간 케어와 24시간 한국어 비상 핫라인이 함께합니다.",
  },
];

export function HowItWorks() {
  return (
    <section id="service" className="relative bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="여행이 시작되는 4단계"
          title={
            <>
              우리 가족 이야기가
              <br /> 일정이 되는 과정
            </>
          }
          subtitle="폰텐의 여행은 항공권 예약이 아닌, 우리 가족의 이야기를 듣는 데서 시작합니다."
        />

        <div className="relative mt-16">
          {/* 가로 점선 (데스크톱) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[42px] hidden md:block"
          >
            <div className="mx-12 border-t border-dashed border-coral/30" />
          </div>

          <ol className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-6">
            {steps.map((s, i) => (
              <MotionFadeUp key={s.title} delay={i * 0.08}>
                <li className="relative flex flex-col items-start md:items-center md:text-center">
                  <div className="relative z-10 flex h-[84px] w-[84px] items-center justify-center rounded-full bg-cream ring-1 ring-coral/30">
                    <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-coral text-[12px] font-semibold text-white shadow-soft">
                      {i + 1}
                    </span>
                    <s.icon className="h-8 w-8 text-coral" strokeWidth={1.4} />
                  </div>
                  <h3 className="serif mt-5 text-[20px] text-ink">{s.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-[1.7] text-muted md:max-w-[220px]">
                    {s.desc}
                  </p>
                </li>
              </MotionFadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
