import type { ComponentProps } from "react";

const styles = {
  primary: "bg-neon text-night shadow-[0_10px_40px_-12px_#3bff9e] hover:-translate-y-0.5 hover:shadow-[0_16px_44px_-10px_#3bff9e]",
  secondary: "glass text-ink hover:-translate-y-0.5 hover:border-blue",
  quiet: "border border-line text-ink hover:border-blue hover:text-blue",
} as const;

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:translate-y-0 active:scale-[0.98]";
const sizes = { md: "px-6 py-3", sm: "px-4 py-2 text-[0.95rem]" } as const;

export type ButtonLook = { variant?: keyof typeof styles; size?: keyof typeof sizes };

export const buttonClass = ({ variant = "primary", size = "md" }: ButtonLook = {}) => `${base} ${sizes[size]} ${styles[variant]}`;

export function ButtonLink({ variant, size, className = "", ...props }: ComponentProps<"a"> & ButtonLook) {
  return <a className={`${buttonClass({ variant, size })} ${className}`} {...props} />;
}
