"use client";

import { cn } from "@/lib/utils";

export function Input({ className, type = "text", value, onChange, ...props }: {
  className?: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  [key: string]: any;
}) {
  const baseClasses = cn(
    "flex flex-1 rounded-md border-input bg-background p-2 placeholder-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    className,
  );

  return (
    <input
      className={baseClasses}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      {...props}
    />
  );
}