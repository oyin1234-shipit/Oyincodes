import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-navy-100 bg-surface transition-[border-color,background-color] duration-200 ease-smooth hover:border-navy-200 ${className}`}
    >
      {children}
    </div>
  );
}
