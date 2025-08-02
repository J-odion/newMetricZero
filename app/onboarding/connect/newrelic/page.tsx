"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, ArrowLeft, Users } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function NewRelicConnectionPage() {
  const [apiKey, setApiKey] = useState("")

  const handleConnect = () => {
    if (apiKey.trim()) {
      // Process New Relic connection
      window.location.href = "/onboarding/complete"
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
            <div className="w-8 h-1 bg-blue-600 rounded"></div>
            <div className="w-8 h-1 bg-gray-300 rounded"></div>
          </div>
        </div>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-white">Connect New Relic</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-900 border border-blue-800 rounded-lg p-4">
              <h4 className="font-medium text-blue-400 mb-2">Instructions</h4>
              <p className="text-sm text-blue-300">
                We'll use your API key to identify inactive users and potential license savings.
              </p>
            </div>

            <div>
              <Label htmlFor="apiKey" className="text-gray-100">
                New Relic API Key *
              </Label>
              <Input
                id="apiKey"
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your New Relic API key"
                required
                className="bg-gray-700 text-white border-gray-600 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex gap-3">
              <Link href="/onboarding/platform" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent text-gray-100 hover:bg-gray-700">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <Button
                onClick={handleConnect}
                disabled={!apiKey.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Connect New Relic & Analyze
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
