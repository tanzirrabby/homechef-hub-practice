"use client";

import { cn } from "@/lib/utils";

export function Select({ items, value, onSelect, className, ...props }: {
  items: { label: string; value: string }[];
  value: string;
  onSelect: (value: string) => void;
  className?: string;
  [key: string]: any;
}) {
  const baseClasses = cn(
    "relative rounded-md bg-background p-1",
    className,
  );

  return (
    <div className={baseClasses} {...props}>
      <button
        className="flex items-center justify-between w-full rounded-md bg-background p-1 placeholder-text-color focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        onClick={() => {}}
      >
        {items.find(item => item.value === value)?.label || value}
        <svg className="h-3 w-3 rotate-180" viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>
      <ul
        className="absolute right-0 mt-2 w-48 rounded-md bg-popover px-2 py-1 shadow-lg ring-1 ring-black/5% z-10"
        role="menu"
      >
        {items.map(item => (
          <li key={item.value} className="px-2 py-1 rounded-md text-sm" role="menuitem" onClick={() => onSelect(item.value)}>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}