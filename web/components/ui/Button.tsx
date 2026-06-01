import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "text";
  size?: "sm" | "md" | "lg";
  shape?: "pill" | "square";
  external?: boolean;
  className?: string;
  experimentKey?: string;
};

const baseClasses =
  "inline-flex items-center justify-center font-bold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

const shapeClasses: Record<NonNullable<ButtonProps["shape"]>, string> = {
  pill: "rounded-full",
  square: "rounded-none",
};

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  // Primary = Landmark green, white text → peacock on hover
  primary:
    "bg-brand-gold text-white hover:bg-brand-navy hover:text-white",
  // Secondary = white, green border + text → peacock border/text on hover
  secondary:
    "bg-white text-brand-gold border-2 border-brand-gold hover:bg-brand-navy hover:border-brand-navy hover:text-white",
  // Tertiary = white on green/dark backgrounds
  tertiary:
    "bg-white text-brand-gold hover:bg-brand-navy hover:text-white",
  // Text = inline-ish link
  text:
    "text-brand-gold underline-offset-4 hover:underline px-2 rounded-none",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  shape = "pill",
  external,
  className = "",
  experimentKey,
}: ButtonProps) {
  const shapeCls = variant === "text" ? "" : shapeClasses[shape];
  const cls = `${baseClasses} ${shapeCls} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
  const dataAttrs = experimentKey ? { "data-experiment-key": experimentKey } : {};

  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...dataAttrs}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...dataAttrs}>
      {children}
    </Link>
  );
}
