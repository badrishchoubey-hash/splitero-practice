import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { LinkProps } from "next/link";

type Variant = "primary" | "secondary" | "surface" | "link";

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type ButtonElementProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
  };

type LinkElementProps = CommonProps &
  Omit<LinkProps, "href"> & {
    as: "link";
    href: LinkProps["href"];
  };

type Props = ButtonElementProps | LinkElementProps;

const baseStyles =
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variantStyles: Record<Variant, string> = {
  primary: "theme-primary",
  secondary: "theme-secondary",
  surface: "theme-surface theme-surface-hover border",
  link: "theme-text hover:opacity-70",
};

export default function Button(props: Props) {
  const { children, variant = "primary", className = "" } = props;

  const styles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (props.as === "link") {
    const { as, href, ...linkProps } = props;

    return (
      <Link href={href} {...linkProps} className={styles}>
        {children}
      </Link>
    );
  }

  const { as, ...buttonProps } = props;

  return (
    <button {...buttonProps} className={styles}>
      {children}
    </button>
  );
}
