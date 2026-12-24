import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "secondary"
  | "outline"
  | "ghost"
  | "coral";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-smooth hover:-translate-y-px active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cobalt-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 [&_svg]:transition-transform [&_svg]:duration-200 [&_svg]:ease-smooth group-hover:[&_svg]:translate-x-0.5";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border border-cobalt-500 bg-cobalt-500 text-white hover:border-cobalt-600 hover:bg-cobalt-600 hover:shadow-subtle",
  navy: "border border-navy-900 bg-navy-900 text-ivory-100 hover:border-navy-800 hover:bg-navy-800",
  secondary:
    "border border-ivory-300 bg-ivory-200 text-navy-900 hover:bg-ivory-300",
  outline:
    "border border-navy-200 bg-transparent text-navy-900 hover:border-cobalt-500 hover:bg-cobalt-50 hover:text-cobalt-700",
  ghost: "text-navy-800 hover:bg-navy-50 hover:text-cobalt-700",
  coral:
    "border border-coral-500 bg-coral-500 text-white hover:border-coral-600 hover:bg-coral-600",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-base",
};

export function buttonStyles(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
): string {
  return `${base} ${variants[variant]} ${sizes[size]}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${buttonStyles(variant, size)} ${className}`}
      {...props}
    />
  );
}
