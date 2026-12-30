import type { ButtonHTMLAttributes } from "react";
import { MapPin, ChevronDown } from "lucide-react";

interface LocationButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  location?: string;
  className?: string;
}

export function LocationButton({
  location,
  className = "",
  type = "button",
  ...props
}: LocationButtonProps) {
  return (
    <button
      type={type}
      aria-label="Set delivery location"
      className={`
        inline-flex items-center gap-2.5
        rounded-lg px-3 py-2
        text-left
        border-2 border-transparent
        transition-colors duration-150
        cursor-pointer
        hover:border-[#718C72]
        active:scale-95
        focus-visible:outline-2 focus-visible:outline-offset-2
        focus-visible:outline-forest
        ${className}
      `}
      {...props}
    >
      <MapPin
        size={21}
        strokeWidth={1.8}
        className="shrink-0 text-forest"
      />

      <span className="flex flex-col">
        <span className="text-xs text-secondary">
          Delivery location
        </span>

        <span className="text-sm font-semibold text-charcoal">
          {location || "Set location"}
        </span>
      </span>

      <ChevronDown
        size={16}
        className="shrink-0 text-secondary"
      />
    </button>
  );
}
