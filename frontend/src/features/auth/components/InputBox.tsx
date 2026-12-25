import { useId } from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
} from "react";

interface InputBoxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
  containerClassName?: string;
}

export function InputBox({
  label,
  error,
  hint,
  leftIcon,
  rightElement,
  containerClassName = "",
  className = "",
  id,
  ...props
}: InputBoxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;

  return (
    <div className={`flex w-full flex-col gap-1.5 ${containerClassName}`}>
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-charcoal"
      >
        {label}
        {props.required && (
          <span className="ml-1 text-red-500">*</span>
        )}
      </label>

      <div
        className={`
          flex h-12 w-full items-center gap-3
          rounded-xl border bg-white px-3.5
          transition-colors duration-200
          ${
            error
              ? "border-red-400 focus-within:border-red-500"
              : "border-border focus-within:border-forest"
          }
          ${props.disabled ? "cursor-not-allowed bg-ivory opacity-60" : ""}
        `}
      >
        {leftIcon && (
          <span className="shrink-0 text-stone">
            {leftIcon}
          </span>
        )}

        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error || hint ? messageId : undefined
          }
          className={`
            h-full min-w-0 flex-1 bg-transparent
            text-sm text-charcoal outline-none
            placeholder:text-stone
            disabled:cursor-not-allowed
            ${className}
          `}
          {...props}
        />

        {rightElement && (
          <div className="flex shrink-0 items-center">
            {rightElement}
          </div>
        )}
      </div>

      {(error || hint) && (
        <p
          id={messageId}
          className={`text-xs ${
            error ? "text-red-500" : "text-secondary"
          }`}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
