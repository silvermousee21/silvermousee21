import { Tag } from "../ui/Tag";
import { SectionHeader } from "../ui/SectionHeader";
import { MotionFadeUp } from "../ui/MotionFadeUp";
import { testimonials } from "@/lib/data/testimonials";

const toneBg: Record<(typeof testimonials)[number]["tone"], string> = {
  warm: "bg-gradient-to-br from-coral-soft/60 to-cream",
  sage: "bg-gradient-to-br from-sage/30 to-cream",
  mustard: "bg-gradient-to-br from-mustard/30 to-cream",
  dawn: "bg-gradient-to-br from-[#F8D8C0] to-cream",
};

export function Testimonials() {
  return (
    <section id="stories" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="가족 여행 사례"
          title={
            <>
              우리 가족의 이야기가
              <br /> 일정이 된 순간들
            </>
          }
          subtitle="폰텐과 함께한 가족들이 들려준 진짜 여행 이야기."
        />

        <div className="mt-12 -mx-5 sm:-mx-8 overflow-x-auto snap-row pb-2 scrollbar-thin">
          <div className="flex gap-5 px-5 sm:px-8 min-w-max">
            {testimonials.map((t, i) => (
              <MotionFadeUp
                key={t.id}
                delay={i * 0.06}
                className="w-[320px] sm:w-[360px] shrink-0"
              >
                <article
                  className={`flex h-full flex-col rounded-2xl border border-line ${toneBg[t.tone]} p-6`}
                >
                  <div className="flex items-baseline justify-between">
                    <h3 className="serif text-[20px] text-ink">
                      {t.family}
                    </h3>
                    <span className="text-[12.5px] text-muted">
                      {t.composition}
                    </span>
                  </div>
                  <div className="mt-1 text-[13px] text-muted">
                    {t.destination} · {t.duration}
                  </div>

                  <p className="serif mt-5 text-[16px] leading-[1.8] text-ink">
                    “{t.quote}”
                  </p>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {t.highlights.map((h) => (
                      <Tag key={h} tone="default">
                        {h}
                      </Tag>
                    ))}
                  </div>
                </article>
              </MotionFadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
