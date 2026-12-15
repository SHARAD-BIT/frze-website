import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FRZE_CONFIG } from "@/lib/frze-data";

type ButtonVariant = "primary" | "dark" | "light" | "outline" | "ghost" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-[var(--accent)] text-[var(--on-accent)] hover:brightness-110 shadow-[var(--shadow-glow)]",
  /** Navy fill. Use on light backgrounds. */
  dark: "bg-[var(--night)] text-white hover:bg-[#0b0d4a]",
  /** White fill. Use on the navy (.on-night) bands. */
  light: "bg-white text-[#010228] hover:bg-[#ffe9e4]",
  outline: "bg-transparent text-[var(--text)] border border-[var(--text)]/25 hover:border-[var(--text)]",
  ghost: "bg-transparent text-[var(--text)] hover:bg-[var(--surface-elevated)]",
  secondary: "bg-[var(--surface-elevated)] text-[var(--text)] hover:brightness-95",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

/**
 * The Google Play button. The app is not on Google Play yet, so until
 * FRZE_CONFIG.playStoreLive is true this renders a non-clickable
 * "Coming soon on Google Play" marker instead of a link to a missing page.
 */
export function StoreButton({
  size = "lg",
  variant = "primary",
  className = "",
}: {
  size?: ButtonSize;
  variant?: ButtonVariant;
  className?: string;
}) {
  if (FRZE_CONFIG.playStoreLive) {
    return (
      <Button href={FRZE_CONFIG.playStoreUrl} external size={size} variant={variant} className={className}>
        <PlayGlyph />
        Get it on Google Play
      </Button>
    );
  }
  return (
    <span
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-dashed border-current/40 font-semibold opacity-80 ${SIZE_CLASSES[size]} ${className}`}
    >
      <PlayGlyph />
      Coming soon on Google Play
    </span>
  );
}

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
      <path d="M4.5 2.6v18.8c0 .5.5.8 1 .5l15.6-9.4c.4-.2.4-.8 0-1L5.5 2.1c-.5-.3-1 0-1 .5z" />
    </svg>
  );
}

/**
 * Section heading. Left-aligned by default, set in the display serif.
 * There is deliberately no small label/pill above the title.
 * Wrap one or two words in <em> for the italic accent.
 */
export function SectionHead({
  title,
  lead,
  align = "left",
  as = "h2",
  className = "",
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  const Tag = as;
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Tag className="h-section">{title}</Tag>
      {lead && <p className="lead mt-5">{lead}</p>}
    </div>
  );
}

/** Text link with an arrow. Use instead of a second button. */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}
