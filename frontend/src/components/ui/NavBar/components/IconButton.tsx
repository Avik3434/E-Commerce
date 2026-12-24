import type { ButtonHTMLAttributes, ReactNode } from "react";

interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  badge?: number;
  className?: string;
}

export function IconButton({
  icon,
  label,
  badge,
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`
        relative inline-flex h-12 w-12 shrink-0
        cursor-pointer items-center justify-center rounded-full
        text-[#292D29]
        transition-all duration-200 ease-in-out
        hover:bg-[#DCE5D7] hover:text-[#254B3B]
        active:scale-95
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-[#254B3B]
        disabled:pointer-events-none disabled:opacity-50
        ${className}
      `}
      {...props}
    >
      {icon}

      {badge !== undefined && badge > 0 && (
        <span
          aria-hidden="true"
          className="
            absolute -right-0.5 -top-0.5
            flex h-[18px] min-w-[18px]
            items-center justify-center
            rounded-full bg-forest px-1
            text-[10px] font-semibold text-white
          "
        >
          {badge > 99 ? "99+" : badge}
        </span>
      )}
    </button>
  );
}