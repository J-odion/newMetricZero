"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowRight, ArrowLeft, Cloud, Users } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function PlatformSelectionPage() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])

  const platforms = [
    { id: "datadog", name: "Datadog", icon: Cloud, color: "purple" },
    { id: "cloudwatch", name: "CloudWatch", icon: Cloud, color: "orange" },
    { id: "newrelic", name: "New Relic", icon: Users, color: "green" },
  ]

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(platformId) ? prev.filter((id) => id !== platformId) : [...prev, platformId],
    )
  }

  const handleContinue = () => {
    if (selectedPlatforms.length > 0) {
      // Redirect to first selected platform's connection page
      const firstPlatform = selectedPlatforms[0]
      window.location.href = `/onboarding/connect/${firstPlatform}`
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-blue-600 mb-2">MetricsZero</h1>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <div className="w-8 h-1 bg-blue-600 rounded"></div>
            <div className="w-8 h-1 bg-blue-600 rounded"></div>
            <div className="w-8 h-1 bg-gray-300 rounded"></div>
            <div className="w-8 h-1 bg-gray-300 rounded"></div>
          </div>
        </div>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Which Platforms Do You Use?</CardTitle>
            <p className="text-sm text-gray-400">Select all that apply.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {platforms.map((platform) => {
              const Icon = platform.icon
              const isSelected = selectedPlatforms.includes(platform.id)

              return (
                <div
                  key={platform.id}
                  className={`flex items-center space-x-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                    isSelected ? "border-blue-500 bg-blue-50" : "border-gray-700 hover:border-gray-600 text-gray-300"
                  }`}
                  onClick={() => handlePlatformToggle(platform.id)}
                >
                  <Checkbox checked={isSelected} onChange={() => handlePlatformToggle(platform.id)} />
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      platform.color === "purple"
                        ? "bg-purple-600"
                        : platform.color === "orange"
                          ? "bg-orange-600"
                          : "bg-green-600"
                    }`}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-medium text-white">{platform.name}</span>
                </div>
              )
            })}

            <div className="flex gap-3 pt-4">
              <Link href="/onboarding/organization" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <Button
                onClick={handleContinue}
                disabled={selectedPlatforms.length === 0}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Continue → Provide Credentials
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
