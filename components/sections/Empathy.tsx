import { MotionFadeUp } from "../ui/MotionFadeUp";
import { SectionHeader } from "../ui/SectionHeader";

const concerns = [
  {
    quote: "애가 지치지 않을 동선이 가장 어려워요.",
    sub: "유아·초등 자녀와 떠나는 부모님들의 이야기",
    tone: "warm",
  },
  {
    quote: "부모님 무릎이 걱정돼서 일정을 못 짜요.",
    sub: "3대가 함께 떠나는 가족들의 이야기",
    tone: "sage",
  },
  {
    quote: "가이드북 따라가다 우리 가족 시간이 사라져요.",
    sub: "‘우리만의 여행’을 그리는 모든 가족의 이야기",
    tone: "mustard",
  },
] as const;

const toneCard: Record<(typeof concerns)[number]["tone"], string> = {
  warm: "from-coral-soft/40 to-cream",
  sage: "from-sage/25 to-cream",
  mustard: "from-mustard/30 to-cream",
};

function QuoteMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-7 w-7 text-coral/70"
      fill="currentColor"
      aria-hidden
    >
      <path d="M9 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1c0 1.1-.9 2-2 2v2c2.21 0 4-1.79 4-4V7zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2v1c0 1.1-.9 2-2 2v2c2.21 0 4-1.79 4-4V7z" />
    </svg>
  );
}

export function Empathy() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="혹시 이런 고민"
          title={
            <>
              여행을 그릴 때마다,
              <br />
              마음에 걸리는 한 가지가 있죠
            </>
          }
          subtitle="모든 가족 여행에는 ‘우리 가족만의 변수’가 있습니다. 폰텐은 그 변수에서 출발합니다."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {concerns.map((c, i) => (
            <MotionFadeUp key={c.quote} delay={i * 0.08}>
              <div
                className={`relative h-full rounded-2xl border border-line bg-gradient-to-b ${
                  toneCard[c.tone]
                } p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft`}
              >
                <QuoteMark />
                <p className="serif mt-4 text-[20px] leading-[1.55] text-ink">
                  “{c.quote}”
                </p>
                <p className="mt-5 text-[13.5px] text-muted">— {c.sub}</p>
              </div>
            </MotionFadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
