import Link from "next/link";
import { ButtonHTMLAttributes } from "react";

type Variant = "gold" | "outline" | "ghost" | "purple";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-purple-deep hover:bg-gold-light hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(201,162,39,0.6)]",
  outline:
    "border border-gold/60 text-gold hover:bg-gold hover:text-purple-deep",
  ghost: "text-white/90 hover:text-gold",
  purple:
    "bg-purple-deep text-white hover:bg-purple-bright hover:-translate-y-0.5 shadow-[0_8px_24px_-8px_rgba(51,11,87,0.5)]",
};

export function LinkButton({
  href,
  variant = "gold",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "gold",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
