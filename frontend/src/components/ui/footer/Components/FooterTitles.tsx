import type { ReactNode } from "react"

interface FooterTitlesTypes {
  children: ReactNode
  className?: string
}

function FooterTitles({
  children,
  className = "",
  ...props
}: FooterTitlesTypes) {
  return (
    <h3
      className={`text-lg md:text-xl font-semibold text-[#173F2B] tracking-tight mb-5 ${className}`}
      {...props}
    >
      {children}
    </h3>
  )
}

export default FooterTitles