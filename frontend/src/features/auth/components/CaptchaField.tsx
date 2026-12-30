import { RefreshCw, ShieldCheck } from "lucide-react";

interface CaptchaFieldProps {
  image: string | null;
  value: string;
  onChange: (value: string) => void;
  onRefresh: () => void;
  isLoading?: boolean;
  error?: string;
  disabled?: boolean;
}

export function CaptchaField({
  image,
  value,
  onChange,
  onRefresh,
  isLoading = false,
  error,
  disabled = false,
}: CaptchaFieldProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor="captcha"
        className="flex items-center gap-2 text-sm font-medium text-charcoal"
      >
        <ShieldCheck size={16} className="text-forest" />
        Security Verification
      </label>

      <div className="flex items-center gap-3">
        {/* CAPTCHA Image */}
        <div className="
          flex h-14 flex-1 items-center justify-center
          overflow-hidden rounded-xl border border-border
          bg-ivory
        ">
          {isLoading ? (
            <RefreshCw
              size={20}
              className="animate-spin text-secondary"
            />
          ) : image ? (
            <img
              src={image}
              alt="CAPTCHA verification code"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="text-xs text-stone">
              CAPTCHA unavailable
            </span>
          )}
        </div>

        {/* Refresh Button */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading || disabled}
          aria-label="Refresh CAPTCHA"
          title="Get a new CAPTCHA"
          className="
            flex h-14 w-14 shrink-0 items-center justify-center
            rounded-xl border border-border bg-white
            text-secondary transition-colors duration-200
            hover:border-forest hover:text-forest
            focus-visible:outline-2 focus-visible:outline-offset-2
            focus-visible:outline-forest
            disabled:cursor-not-allowed disabled:opacity-50
          "
        >
          <RefreshCw
            size={19}
            className={isLoading ? "animate-spin" : ""}
          />
        </button>
      </div>

      {/* CAPTCHA Input */}
      <input
        id="captcha"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Enter the characters above"
        autoComplete="off"
        spellCheck={false}
        autoCapitalize="none"
        maxLength={5}
        disabled={disabled || isLoading || !image}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "captcha-error" : undefined}
        className={`
          h-12 w-full rounded-xl border bg-white px-3.5
          text-sm text-charcoal outline-none
          placeholder:text-stone
          transition-colors duration-200
          disabled:cursor-not-allowed disabled:bg-ivory
          ${
            error
              ? "border-red-400 focus:border-red-500"
              : "border-border focus:border-forest"
          }
        `}
      />

      {error && (
        <p
          id="captcha-error"
          role="alert"
          className="text-xs font-medium text-red-500"
        >
          {error}
        </p>
      )}

      <p className="text-xs text-secondary">
        Enter the characters shown in the image. The code is case-insensitive.
      </p>
    </div>
  );
}
