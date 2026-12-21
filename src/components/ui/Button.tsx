import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "dark" | "secondary";
  size?: 42 | 48 | 52 | 54;
  loading?: boolean;
};

function Button({
  variant = "primary",
  size = 48,
  loading = false,
  disabled = false,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const sizeClasses = {
    42: "h-[42px]",
    48: "h-[48px]",
    52: "h-[52px]",
    54: "h-[54px]",
  };

  const isInactive = disabled || loading;

  const variantClasses = {
    primary: "bg-[var(--action-primary)] ",
    dark: "bg-[var(--green-900)]",
    secondary: "bg-[var(--bg-surface)] border border-[var(--border-default)]",
  };

  const colorClass = variant === "primary" && isInactive ? "bg-[var(--state-selected-bg)]" : variantClasses[variant];

  const textClass =
    variant === "primary" && loading
      ? "text-[var(--green-700)]"
      : variant === "primary" && disabled
        ? "text-[var(--neutral-400)]"
        : variant === "dark"
          ? "text-white"
          : "text-[var(--text-primary)]";

  return (
    <button
      {...props}
      type={type}
      disabled={isInactive}
      className={`inline-flex items-center justify-center
  px-[14px] rounded-[12px]
  text-[14px] font-medium leading-[21px]
  ${sizeClasses[size]} ${colorClass} ${textClass}
  enabled:cursor-pointer disabled:cursor-not-allowed
  enabled:hover:brightness-95 transition-[filter] duration-150
`}
    >
      {loading ? "불러오는 중…" : children}
    </button>
  );
}

export default Button;
