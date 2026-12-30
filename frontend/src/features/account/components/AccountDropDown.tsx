
import { useAuth } from "../../../features/auth/hooks/useAuth";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, UserRoundPlus } from "lucide-react";

import { Button } from "./Button";
import { IconButton } from "../../../components/Layout/NavBar/index";

export function AccountDropDown() {
  const { isAuthenticated, isLoading } = useAuth();

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  function handleNavigation(path: string) {
    setIsOpen(false);
    navigate(path);
  }

  if (isLoading) return null;

  return (
    <div
      ref={dropdownRef}
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <IconButton
        icon={<UserRoundPlus size={20} strokeWidth={1.8} />}
        label="Account"
      />

      {isOpen && (
        <div
          className="
    absolute right-0 top-full z-50
    w-[240px] rounded-2xl border border-border
    bg-white p-5 shadow-lg

    after:absolute
    after:-top-2
    after:right-5
    after:h-4
    after:w-4
    after:rotate-45
    after:border-l
    after:border-t
    after:border-border
    after:bg-white
  "
        >
          {!isAuthenticated ? (
            <>
              <div className="mb-5 text-center">
                <h3 className="text-lg font-bold text-charcoal">
                  Welcome to OnYourDoor
                </h3>

                <p className="mt-1 text-sm text-secondary">
                  Sign in for orders, deals & local fresh delivery
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <Button
                  bgColor="#254B3B"
                  textColor="#FFFFFF"
                  onClick={() => handleNavigation("/login")}
                >
                  <LogIn size={19} />
                  Log In
                </Button>

                <Button
                  variant="secondary"
                  onClick={() => handleNavigation("/register")}
                >
                  <UserRoundPlus size={19} />
                  Create Account
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleNavigation("/profile")}
                className="rounded-lg px-3 py-2 text-left text-sm hover:bg-ivory"
              >
                My Profile
              </button>

              <button
                onClick={() => handleNavigation("/orders")}
                className="rounded-lg px-3 py-2 text-left text-sm hover:bg-ivory"
              >
                My Orders
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
