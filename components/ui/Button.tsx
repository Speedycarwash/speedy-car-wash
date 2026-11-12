// LOCKED primitive. Link-styled button (all CTAs on this site navigate or dial).
// Variants: "sun" (main CTA, yellow), "brand" (blue), "ghost" (outline on dark),
// "outline" (outline on light). Min height 48px for touch. Chunky, bevelled,
// with a quick press. Props are shared with every page: do not change them.
import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "sun" | "brand" | "ghost" | "outline";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 " +
  "text-base font-bold tracking-[0.01em] cursor-pointer select-none " +
  "transition-[transform,background-color,box-shadow,color,border-color] duration-150 ease-(--ease-out-soft) " +
  "active:translate-y-px active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 " +
  "[&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  sun: "bevel bg-sun text-brand-ink hover:bg-sun-deep",
  brand: "bevel bg-brand text-white hover:bg-brand-deep",
  ghost: "border-2 border-white/80 text-white hover:border-white hover:bg-white hover:text-brand-deep",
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
