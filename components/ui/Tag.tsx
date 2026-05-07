import type { ReactNode } from "react";

type TagProps = {
  children: ReactNode;
  tone?: "default" | "sage" | "mustard" | "coral";
  className?: string;
};

const toneStyles: Record<NonNullable<TagProps["tone"]>, string> = {
  default: "bg-ink/5 text-ink/80",
  sage: "bg-sage/15 text-sage-dark",
  mustard: "bg-mustard/15 text-[#8a6422]",
  coral: "bg-coral/12 text-coral-dark",
};

export function Tag({ children, tone = "default", className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12.5px] font-medium tracking-wide ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
