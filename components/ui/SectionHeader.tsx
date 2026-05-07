import type { ReactNode } from "react";
import { MotionFadeUp } from "./MotionFadeUp";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: Props) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <MotionFadeUp className={`max-w-2xl ${alignCls} ${className}`}>
      {eyebrow && (
        <div
          className={`mb-3 text-[13px] font-medium uppercase tracking-[0.18em] text-coral ${
            align === "center" ? "justify-center" : ""
          } flex items-center gap-2`}
        >
          <span className="inline-block h-px w-6 bg-coral/50" />
          {eyebrow}
          <span className="inline-block h-px w-6 bg-coral/50" />
        </div>
      )}
      <h2 className="serif text-[28px] sm:text-[34px] md:text-[40px] leading-[1.3] text-ink">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[15.5px] sm:text-base leading-[1.75] text-muted">
          {subtitle}
        </p>
      )}
    </MotionFadeUp>
  );
}
