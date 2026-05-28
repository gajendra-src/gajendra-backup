import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "tertiary" | "text";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
  experimentKey?: string;
};

const baseClasses =
  "inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold";

const sizeClasses: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-base",
};

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-brand-navy text-white hover:bg-brand-navy-dark shadow-sm hover:shadow-md",
  secondary:
    "bg-white text-brand-navy border-2 border-brand-navy hover:bg-brand-navy hover:text-white",
  tertiary:
    "bg-brand-gold text-brand-navy hover:bg-brand-gold-dark hover:text-white shadow-sm",
  text:
    "text-brand-navy underline-offset-4 hover:underline px-2",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external,
  className = "",
  experimentKey,
}: ButtonProps) {
  const cls = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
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
