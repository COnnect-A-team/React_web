import type { ComponentProps } from "react";

type TextFieldProps = ComponentProps<"input">;

function TextField({ className, ...props }: TextFieldProps) {
  return (
    <input
      {...props}
      className={`h-[52px] w-full rounded-[12px] border border-[#e2e8e0] bg-[#f6f6f6] px-[14px] text-[15px] font-medium text-[var(--text-primary)] focus:border-[var(--green-500)] focus:outline-none ${className ?? ""}`}
    />
  );
}

export default TextField;
