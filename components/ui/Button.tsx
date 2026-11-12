// LOCKED primitive. Link-styled button (all CTAs on this site navigate or dial).
// Variants: "sun" (main CTA, yellow), "brand" (blue), "ghost" (outline on dark),
// "outline" (outline on light). Min height 48px for touch.
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "sun" | "brand" | "ghost" | "outline";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 font-semibold " +
  "transition-[transform,background-color,box-shadow,color] duration-200 ease-(--ease-out-soft) " +
  "active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 cursor-pointer";

const variants: Record<Variant, string> = {
  sun: "bg-sun text-brand-ink shadow-card hover:bg-sun-deep hover:shadow-lift",
  brand: "bg-brand text-white shadow-card hover:bg-brand-deep hover:shadow-lift",
  ghost: "border-2 border-white/70 text-white hover:bg-white hover:text-brand-deep",
  outline: "border-2 border-brand text-brand hover:bg-brand hover:text-white",
};

type Props = {
  href: string;
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"a">, "href">;

export function Button({ href, variant = "sun", icon, children, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={cls}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {icon}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {icon}
      {children}
    </Link>
  );
}
