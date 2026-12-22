import { Link } from "react-router-dom";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost";

type ButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
};

const base = {
  primary: "btn-primary",
  ghost: "btn-ghost",
} satisfies Record<Variant, string>;

/** Polymorphic CTA: renders a router Link, an anchor, or a button. */
export function Button({
  children,
  variant = "primary",
  className,
  to,
  href,
  onClick,
  type = "button",
  disabled,
  external,
  ariaLabel,
}: ButtonProps) {
  const classes = `${base[variant]} ${className ?? ""} ${
    disabled ? "pointer-events-none opacity-60" : ""
  }`;

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
}
