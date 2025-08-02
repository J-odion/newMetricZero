"use client"

import { useEffect, useState } from "react"

interface CloudParticle {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  speed: number
}

export function AnimatedBackground() {
  const [particles, setParticles] = useState<CloudParticle[]>([])
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    // Initialize cloud particles
    const initialParticles: CloudParticle[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 20 + 10,
      opacity: Math.random() * 0.03 + 0.01,
      speed: Math.random() * 0.5 + 0.1,
    }))
    setParticles(initialParticles)

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)

    // Animate particles
    const animateParticles = () => {
      setParticles((prev) =>
        prev.map((particle) => ({
          ...particle,
          x: (particle.x + particle.speed * 0.1) % 100,
          y: particle.y + Math.sin(Date.now() * 0.001 + particle.id) * 0.01,
        })),
      )
    }

    const interval = setInterval(animateParticles, 100)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      clearInterval(interval)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="infraGrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0 10 L 20 10 M 10 0 L 10 20" stroke="currentColor" strokeWidth="0.3" />
              <circle cx="10" cy="10" r="0.5" fill="currentColor" opacity="0.4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#infraGrid)" className="text-orange-400" />
        </svg>
      </div>

      {/* Animated cloud particles */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-cyan-400/20 blur-xl"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size * 0.6}px`,
              opacity: particle.opacity,
              transform: `translateY(${scrollY * particle.speed * 0.1}px)`,
            }}
          />
        ))}
      </div>

      {/* Infrastructure nodes */}
      <div className="absolute inset-0">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-orange-400/10 rounded-full animate-pulse"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + Math.sin(i) * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: "3s",
            }}
          />
        ))}
      </div>
    </div>
  )
}
