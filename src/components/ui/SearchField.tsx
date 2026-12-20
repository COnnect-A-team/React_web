import type { ComponentProps } from "react";

type SearchFieldProps = ComponentProps<"input"> & {
  variant?: "Default" | "Focused" | "Filled" | "Loading" | "Disabled";
};

function SearchField({
  variant = "Default",
  className,
  disabled = false,
  placeholder = "식품명을 검색하세요",
  ...props
}: SearchFieldProps) {
  const isDisabled = disabled || variant === "Disabled";
  const isLoading = variant === "Loading";

  const stateClass =
    variant === "Focused"
      ? "bg-[var(--bg-surface)] border-[#94c443]"
      : "bg-[var(--bg-subtle)] border-[var(--border-default)]";

  return (
    <div
      className={`
        flex h-[52px] w-full items-center gap-[12px]
        rounded-[12px] border px-[16px] py-[8px]
        focus-within:border-[#94c443]
        focus-within:bg-[var(--bg-surface)]
        ${stateClass}
        ${className ?? ""}
      `}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 15 15"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${isDisabled ? "text-[var(--neutral-400)]" : "text-[var(--neutral-500)]"}`}
      >
        <path
          d="M12.67 7.335C12.67 10.2814 10.2814 12.67 7.335 12.67C4.38856 12.67 2 10.2814 2 7.335C2 4.38856 4.38856 2 7.335 2C10.2814 2 12.67 4.38856 12.67 7.335Z"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 14.0001L11.1 11.1001"
          stroke="currentColor"
          strokeWidth={1.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <input
        {...props}
        type="search"
        disabled={isDisabled}
        readOnly={isLoading || props.readOnly}
        aria-busy={isLoading}
        placeholder={isLoading ? "검색 중…" : placeholder}
        className={`
          min-w-0 flex-1 bg-transparent
          text-[14px] font-normal leading-[21px]
          text-[var(--text-primary)]
          placeholder:text-[var(--text-secondary)]
          focus:outline-none
          disabled:cursor-not-allowed
          disabled:text-[var(--neutral-400)]
          disabled:placeholder:text-[var(--neutral-400)]
        `}
      />
    </div>
  );
}

export default SearchField;
