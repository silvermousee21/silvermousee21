import { MapPin } from "lucide-react";
import { Tag } from "../ui/Tag";
import { Button } from "../ui/Button";
import type { Expert } from "@/lib/data/experts";

const toneBg: Record<Expert["tone"], string> = {
  warm: "bg-gradient-to-br from-coral-soft via-mustard/40 to-coral/30",
  sage: "bg-gradient-to-br from-sage/40 via-cream to-mustard/30",
  mustard: "bg-gradient-to-br from-mustard/50 via-coral-soft to-cream",
  dawn: "bg-gradient-to-br from-[#F8D8C0] via-[#F4C0A2] to-[#E9A98A]",
};

export function ExpertCard({ expert }: { expert: Expert }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div
        className={`relative flex h-44 items-center justify-center ${toneBg[expert.tone]}`}
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/80 backdrop-blur shadow-soft">
          <span className="serif text-[28px] text-ink/80">
            {expert.initial}
          </span>
        </div>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[11.5px] font-medium text-ink/75 backdrop-blur">
          <MapPin className="h-3 w-3" />
          {expert.city} {expert.yearsLocal}년차
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-baseline justify-between">
          <h3 className="serif text-[19px] text-ink">{expert.name}</h3>
          <span className="text-[12.5px] text-muted">
            {expert.country}
          </span>
        </div>
        <p className="mt-2 text-[14px] leading-[1.7] text-ink/75">
          “{expert.bio}”
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {expert.tags.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-3 text-[12.5px] text-muted">
          {expert.languages.join(" · ")}
        </div>

        <div className="mt-5 pt-5 border-t border-line">
          <Button
            href="#cta"
            variant="ghost"
            size="md"
            className="w-full justify-center"
          >
            이 전문가에게 상담 요청
          </Button>
        </div>
      </div>
    </article>
  );
}
