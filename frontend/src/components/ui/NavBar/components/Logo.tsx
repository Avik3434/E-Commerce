
import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  showText?: boolean;
}
const path = "../../"
export function Logo({
  className = "",
  showText = true,
}: LogoProps) {
  return (
    <Link
      to="/"
      aria-label="OnYourDoor home"
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      
      {showText ? (
        <img
          src="/images/logo/OnYourDoor.svg"
          alt="OnYourDoor - Fresh, Organic, Direct to You"
          className="h-auto w-[190px] object-contain"
        />
      ) : (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-10 w-10 shrink-0"
          aria-hidden="true"
        >
          <path
            d="M9 40V12C9 9.79 10.79 8 13 8H35C37.21 8 39 9.79 39 12V40"
            stroke="#254B3B"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17 40V15H31V40"
            stroke="#718C72"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="27" cy="28" r="1.5" fill="#254B3B" />
          <path
            d="M13 23H35L33 40H15L13 23Z"
            fill="#254B3B"
            stroke="#254B3B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M20 23V20C20 17.79 21.79 16 24 16C26.21 16 28 17.79 28 20V23"
            stroke="#F4F1E8"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      )}
    </Link>
  );
}
