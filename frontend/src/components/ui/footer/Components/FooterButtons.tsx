import { NavLink } from "react-router-dom"
import type { ReactNode } from "react"

interface FooterButtonsType {
  children: ReactNode
  to: string
  className?: string
}

function FooterButtons({
  children,
  to,
  className = "",
  ...props
}: FooterButtonsType) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `relative inline-block w-max shrink-0 py-2 text-sm font-medium transition-colors duration-300 after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#315C45] after:transition-all after:duration-300 after:ease-out hover:text-[#113925] hover:after:w-full ${
          isActive
            ? "text-[#173F2B] after:w-full"
            : "text-[#315C45]"
        } ${className}`
      }
      {...props}
    >
      {children}
    </NavLink>
  )
}

export default FooterButtons