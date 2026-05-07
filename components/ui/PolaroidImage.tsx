import type { ReactNode } from "react";

type Props = {
  /** SVG/이미지 자리에 들어갈 React node — 실제 사진 미사용 시 그라데이션 placeholder */
  children?: ReactNode;
  caption?: string;
  rotate?: number;
  /** 색상 그라데이션 placeholder 톤 */
  tone?: "warm" | "sage" | "mustard" | "dawn";
  className?: string;
};

const toneBg: Record<NonNullable<Props["tone"]>, string> = {
  warm: "bg-gradient-to-br from-coral-soft via-mustard/40 to-coral/30",
  sage: "bg-gradient-to-br from-sage/40 via-cream to-mustard/30",
  mustard: "bg-gradient-to-br from-mustard/50 via-coral-soft to-cream",
  dawn: "bg-gradient-to-br from-[#F8D8C0] via-[#F4C0A2] to-[#E9A98A]",
};

export function PolaroidImage({
  children,
  caption,
  rotate = -2,
  tone = "warm",
  className = "",
}: Props) {
  return (
    <div
      style={{ transform: `rotate(${rotate}deg)` }}
      className={`relative bg-white p-3 pb-10 shadow-polaroid rounded-sm transition-transform duration-300 hover:rotate-0 ${className}`}
    >
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-[2px] ${toneBg[tone]}`}
      >
        {children}
      </div>
      {caption && (
        <div className="absolute bottom-2.5 left-0 right-0 text-center serif text-[14px] text-ink/70">
          {caption}
        </div>
      )}
    </div>
  );
}
