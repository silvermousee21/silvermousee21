import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "link";
type Size = "md" | "lg";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-coral text-white hover:bg-coral-dark shadow-soft hover:-translate-y-0.5",
  ghost:
    "bg-transparent text-ink border border-ink/20 hover:border-ink/60 hover:bg-ink/5",
  link: "bg-transparent text-coral hover:text-coral-dark underline underline-offset-4 decoration-coral/40 hover:decoration-coral",
};

const sizeStyles: Record<Size, string> = {
  md: "px-5 py-2.5 text-[15px]",
  lg: "px-7 py-3.5 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  Omit<ComponentProps<"button">, keyof CommonProps> & { href?: undefined };

type LinkProps = CommonProps &
  Omit<ComponentProps<"a">, keyof CommonProps> & { href: string };

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 focus-visible:ring-offset-cream";
  const cls = `${base} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if ("href" in rest && rest.href) {
    return (
      <Link href={rest.href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button {...(rest as ComponentProps<"button">)} className={cls}>
      {children}
    </button>
  );
}
