import type { ReactNode } from "react";
import { cn } from "../lib/utils";

export type ButtonVariant = "primary" | "outline" | "ghost" | "light" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  target?: string;
  rel?: string;
  ariaLabel?: string;
  disabled?: boolean;
};

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-lg shadow-brand/20 hover:bg-brand-dark hover:shadow-brand/30",
  outline:
    "border border-white/15 bg-white/5 text-white hover:border-brand/60 hover:bg-brand/10",
  ghost: "text-white hover:text-brand",
  light: "bg-white text-ink hover:bg-white/90",
  dark: "bg-ink text-white hover:bg-ink-soft",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-3 text-sm",
  lg: "px-6 py-3.5 text-base",
};

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  className,
  icon,
  iconPosition = "right",
  target,
  rel,
  ariaLabel,
  disabled,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);
  const iconNode = icon ? (
    <span
      className={cn(
        "transition-transform duration-300",
        iconPosition === "left"
          ? "group-hover:-translate-x-0.5"
          : "group-hover:translate-x-0.5",
      )}
    >
      {icon}
    </span>
  ) : null;

  const content = (
    <>
      {iconPosition === "left" ? iconNode : null}
      <span>{children}</span>
      {iconPosition === "right" ? iconNode : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : rel}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
