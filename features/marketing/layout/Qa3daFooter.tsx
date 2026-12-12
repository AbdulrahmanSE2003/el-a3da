"use client"

import Image from "next/image"

import footerIllu from "@/public/images/illustrations/footer.png"

interface Qa3daFooterProps {
  alt?: string
  className?: string
}

export function Qa3daFooter({ alt = "", className = "" }: Qa3daFooterProps) {
  return (
    <footer
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-0 m-0 hidden w-full p-0 max-sm:block ${className}`}
    >
      <div>
        <Image
          src={footerIllu}
          alt={alt}
          priority
          aria-hidden={alt.length === 0}
          className="m-0 block h-auto w-full max-w-none border-0 object-contain p-0"
        />
      </div>
    </footer>
  )
}
