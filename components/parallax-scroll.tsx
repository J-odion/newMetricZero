"use client"

import type React from "react"

import { useEffect, useState } from "react"

export function ParallaxScroll({ children, speed = 0.5 }: { children: React.ReactNode; speed?: number }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      style={{
        transform: `translateY(${scrollY * speed}px)`,
      }}
      className="transition-transform duration-75 ease-out"
    >
      {children}
    </div>
  )
}
