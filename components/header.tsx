"use client"

import { Button } from "@/components/ui/button"
import { Menu, X, Zap } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 w-full bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-400 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl sm:text-2xl font-bold text-white">MetricsZero</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link href="/" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
              Platform
            </Link>
            <Link href="/integrations" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
              Integrations
            </Link>
            <Link href="/about" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
              Contact
            </Link>
            <Link href="/auth/login">
              <Button
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-200 hover:bg-gray-800 bg-transparent font-medium"
              >
                Log In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button size="sm" className="bg-orange-500 hover:bg-orange-600 font-medium">
                Sign Up
              </Button>
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden text-gray-200" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-800">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
                Platform
              </Link>
              <Link href="/integrations" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
                Integrations
              </Link>
              <Link href="/about" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
                About
              </Link>
              <Link href="/contact" className="text-gray-200 hover:text-orange-400 transition-colors font-medium">
                Contact
              </Link>
              <div className="flex flex-col space-y-2 pt-4">
                <Link href="/auth/login">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-600 text-gray-200 hover:bg-gray-800 bg-transparent font-medium"
                  >
                    Log In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 font-medium">
                    Sign Up
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
