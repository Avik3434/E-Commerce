import {
  NavLink as RouterNavLink,
  type NavLinkProps as RouterNavLinkProps,
} from "react-router-dom";

interface NavLinkProps extends Omit<RouterNavLinkProps, "className"> {
  className?: string;
}

export function NavLink({
  children,
  to,
  className = "",
  end = false,
  ...props
}: NavLinkProps) {
  return (
    <RouterNavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `
          relative px-3 py-2 text-[15px] font-medium
          transition-colors duration-200

          after:absolute
          after:bottom-0
          after:left-3
          after:right-3
          after:h-[2px]
          after:rounded-full
          after:bg-forest
          after:origin-left
          after:transition-transform
          after:duration-300
          after:ease-in-out

          ${
            isActive
              ? "font-semibold text-forest after:scale-x-100"
              : "text-secondary after:scale-x-0 hover:text-forest hover:after:scale-x-100"
          }

          ${className}
        `
      }
      {...props}
    >
      {children}
    </RouterNavLink>
  );
}