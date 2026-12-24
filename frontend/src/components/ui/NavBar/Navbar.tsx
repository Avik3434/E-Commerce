import { Bell, UserRound, ShoppingCart } from "lucide-react";


import {
  Logo,
  NavLink,
  SearchBar,
  LocationButton,
  IconButton,
} from "./index";
import { AccountDropDown } from "../../../features/account/components/AccountDropDown";

interface NavbarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearch: (value: string) => void;

  location?: string;
  notificationCount?: number;
  cartCount?: number;

  onLocationClick: () => void;
  onNotificationClick: () => void;
  onAccountClick: () => void;
  onCartClick: () => void;
}

export function Navbar({
  searchValue,
  onSearchChange,
  onSearch,
  location,
  notificationCount = 0,
  cartCount = 0,
  onLocationClick,
  onNotificationClick,
  onAccountClick,
  onCartClick,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-sand bg-white">
      <div className="mx-auto max-w px-4 lg:px-12">


        {/* Desktop Navbar */}
        <div className="hidden min-h-[54px] items-center gap-6 lg:flex">
          {/* Left Section */}
          <div className="flex shrink-0 items-center gap-6">
            <Logo />

            <nav className="flex shrink-0 items-center gap-2">
              <NavLink to="/" end>
                Home
              </NavLink>

              <NavLink to="/shop">
                Shop
              </NavLink>

              <NavLink to="/categories">
                Categories
              </NavLink>

              <NavLink to="/offers">
                Offers
              </NavLink>
            </nav>
          </div>

          {/* Center Search */}
          <div className="mx-auto flex min-w-0 flex-1 justify-center">
            <SearchBar
              value={searchValue}
              onChange={onSearchChange}
              onSearch={onSearch}
              className="w-full max-w-[560px]"
            />
          </div>

          {/* Right Section */}
          <div className="flex shrink-0 items-center gap-5">
            <LocationButton
              location={location}
              onClick={onLocationClick}
            />

            <div className="flex shrink-0 items-center gap-2">
              <IconButton
                icon={<Bell size={20} strokeWidth={1.8} />}
                label="Notifications"
                badge={notificationCount}
                onClick={onNotificationClick}
              />

              <AccountDropDown />

              <IconButton
                icon={<ShoppingCart size={20} strokeWidth={1.8} />}
                label="Cart"
                badge={cartCount}
                onClick={onCartClick}
              />
            </div>
          </div>
        </div>


        {/* Mobile Navbar */}
        <div className="flex min-h items-center justify-between gap-3 lg:hidden">
          <Logo />

          <div className="flex items-center gap-1">
            <IconButton
              icon={<Bell size={20} />}
              label="Notifications"
              badge={notificationCount}
              onClick={onNotificationClick}
            />

            <AccountDropDown />

            <IconButton
              icon={<ShoppingCart size={20} />}
              label="Cart"
              badge={cartCount}
              onClick={onCartClick}
            />
          </div>
        </div>

        {/* Mobile Search */}
        <div className="pb-3 lg:hidden">
          <SearchBar
            value={searchValue}
            onChange={onSearchChange}
            onSearch={onSearch}
          />
        </div>

      </div>
    </header>
  );
}