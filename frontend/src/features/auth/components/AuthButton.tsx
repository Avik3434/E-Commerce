import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface AuthButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  bgColor?: string;
  textColor?: string;
  isLoading?: boolean;
}

export function AuthButton({
  children,
  bgColor = "#2F5D3A",
  textColor = "#FFFFFF",
  isLoading = false,
  disabled,
  className = "",
  type = "button",
  style,
  ...props
}: AuthButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        ...style,
      }}
      className={`
        flex w-full items-center justify-center gap-2
        rounded-xl px-5 py-3
        text-sm font-semibold
        transition-all duration-200 ease-in-out

        hover:-translate-y-0.5
        hover:brightness-95

        active:translate-y-0
        active:scale-[0.99]

        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-forest

        disabled:cursor-not-allowed
        disabled:opacity-60
        disabled:hover:translate-y-0

        ${className}
      `}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-current/40 border-t-current" />
          Please wait...
        </>
      ) : (
        children
      )}
    </button>
  );
}
