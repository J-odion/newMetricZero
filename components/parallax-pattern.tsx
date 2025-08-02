"use client"

import { useEffect, useState } from "react"

export function ParallaxPattern() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          transform: `translateY(${scrollY * 0.1}px) scale(${1 + scrollY * 0.0001})`,
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 60 60" preserveAspectRatio="none">
          <defs>
            <pattern id="parallaxGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 0 30 L 60 30 M 30 0 L 30 60" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="30" cy="30" r="1" fill="currentColor" opacity="0.3" />
              <circle cx="0" cy="0" r="0.5" fill="currentColor" opacity="0.2" />
              <circle cx="60" cy="0" r="0.5" fill="currentColor" opacity="0.2" />
              <circle cx="0" cy="60" r="0.5" fill="currentColor" opacity="0.2" />
              <circle cx="60" cy="60" r="0.5" fill="currentColor" opacity="0.2" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#parallaxGrid)" className="text-orange-400" />
        </svg>
      </div>
    </div>
  )
}
