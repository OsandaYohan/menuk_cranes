import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRightIcon } from "./icons";

type ButtonProps = ComponentProps<typeof Link> & { variant?: "primary" | "dark" | "outline" | "ghost-light"; size?: "md" | "lg" };

export function ButtonLink({ variant = "primary", size = "md", className = "", children, ...rest }: ButtonProps) {
  const variants = {
    primary: "bg-brand text-ink hover:bg-brand-dark",
    dark: "bg-ink text-white hover:bg-ink-2",
    outline: "border border-steel-300 bg-white text-ink hover:border-ink",
    "ghost-light": "border border-white/30 text-white hover:bg-white/10",
  };
  const sizes = { md: "px-4 py-2.5 text-sm", lg: "px-6 py-3.5 text-base" };
  return (
    <Link
      className={`inline-flex items-center justify-center gap-2 rounded-md font-semibold transition ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  align = "left",
  light,
}: {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  action?: { href: string; label: string };
  align?: "left" | "center";
  light?: boolean;
}) {
  return (
    <div className={`mb-8 flex flex-col gap-4 sm:mb-10 ${align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={align === "center" ? "max-w-2xl" : "max-w-3xl"}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className={`text-3xl font-bold sm:text-4xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
        {intro && <div className={`mt-3 text-base leading-relaxed ${light ? "text-steel-200" : "text-steel-700"}`}>{intro}</div>}
      </div>
      {action && (
        <Link href={action.href} className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-dark">
          {action.label} <ArrowRightIcon className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export function Section({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
