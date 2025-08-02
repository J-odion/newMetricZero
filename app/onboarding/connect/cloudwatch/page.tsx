"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight, ArrowLeft, Cloud } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function CloudWatchConnectionPage() {
  const [credentials, setCredentials] = useState({
    accessKey: "",
    secretKey: "",
  })

  const handleConnect = () => {
    if (credentials.accessKey.trim() && credentials.secretKey.trim()) {
      // Process AWS connection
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
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <Cloud className="w-5 h-5 text-white" />
              </div>
              <CardTitle className="text-white">Connect AWS for CloudWatch Insights</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-blue-900 border border-blue-800 rounded-lg p-4">
              <h4 className="font-medium text-blue-500 mb-2">Instructions</h4>
              <p className="text-sm text-blue-400">
                To assess ingestion volume and eliminate double billing, please enter your access credentials.
              </p>
            </div>

            <div>
              <Label htmlFor="accessKey" className="text-gray-100">
                AWS Access Key *
              </Label>
              <Input
                id="accessKey"
                type="password"
                value={credentials.accessKey}
                onChange={(e) => setCredentials((prev) => ({ ...prev, accessKey: e.target.value }))}
                placeholder="Enter your AWS Access Key"
                className="bg-gray-700 text-gray-100 border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <Label htmlFor="secretKey" className="text-gray-100">
                AWS Secret Key *
              </Label>
              <Input
                id="secretKey"
                type="password"
                value={credentials.secretKey}
                onChange={(e) => setCredentials((prev) => ({ ...prev, secretKey: e.target.value }))}
                placeholder="Enter your AWS Secret Key"
                className="bg-gray-700 text-gray-100 border-gray-600 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="flex gap-3">
              <Link href="/onboarding/platform" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full bg-transparent text-gray-100 hover:bg-gray-700 border-gray-700"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              </Link>
              <Button
                onClick={handleConnect}
                disabled={!credentials.accessKey.trim() || !credentials.secretKey.trim()}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              >
                Connect AWS & Analyze
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
