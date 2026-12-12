"use client";

import { cn } from "@/lib/utils";

export function Button({ children, className, variant = "primary", ...props }: {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  [key: string]: any;
}) {
  const baseClasses = cn(
    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    variant === "primary" && "bg-primary text-primary-foreground hover:bg-primary/90",
    variant === "secondary" && "bg-secondary text-secondary-foreground hover:bg-secondary/90",
    variant === "ghost" && "hover:bg-accent hover-accent/30",
  );

  const finalClasses = cn(baseClasses, className);

  return (
    <button className={finalClasses} {...props}>
      {children}
    </button>
  );
}