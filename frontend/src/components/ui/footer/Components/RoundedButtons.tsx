
import type { ReactNode, ButtonHTMLAttributes } from "react"

interface RoundedButtonType extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: ReactNode
  className?: string
}

function RoundedButtons({
  icon,
  className = "",
  type = "button",
  ...props
}: RoundedButtonType) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE6DC] bg-[#F5F7F2] text-[#315C45] transition-all duration-200 hover:border-[#B8CEBD] hover:bg-[#E5F0E8] hover:text-[#173F2B] ${className}`}
      {...props}
    >
      {icon}
    </button>
  )
}

export default RoundedButtons
