import { type ReactNode } from "react";

export function Container({
  children,
  size = "default",
  className = "",
}: {
  children: ReactNode;
  size?: "default" | "narrow" | "wide";
  className?: string;
}) {
  const maxW =
    size === "narrow" ? "max-w-3xl" : size === "wide" ? "max-w-7xl" : "max-w-6xl";
  return (
    <div className={`mx-auto w-full ${maxW} px-6 sm:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
