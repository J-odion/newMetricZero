import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, DollarSign, Cloud, Users } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { AnimatedBackground } from "@/components/animated-background"

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <AnimatedBackground />
      <Header />

      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-6 bg-orange-500/10 text-orange-400 border-orange-500/20">Native Integrations</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Plug & Save: Native Integrations for{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                Datadog, CloudWatch, and New Relic
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              MetricsZero seamlessly integrates with your observability tools. Setup takes minutes. Results last
              forever.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Datadog Integration */}
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors relative overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
                    <Cloud className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Datadog</CardTitle>
                  <CheckCircle className="w-6 h-6 text-green-600 ml-auto" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">
                  We identify unused custom metrics, reduce ingestion, and prevent host double billing.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800">Savings Example</span>
                  </div>
                  <p className="text-green-700">$10-30k/month depending on ingestion volume.</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Custom metrics optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Ingestion volume reduction
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Host double billing prevention
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* CloudWatch Integration */}
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors relative overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center">
                    <Cloud className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">CloudWatch</CardTitle>
                  <CheckCircle className="w-6 h-6 text-green-600 ml-auto" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">
                  We optimize metric ingestion and NAT Gateway usage, while removing double-billed host charges across
                  CloudWatch + Datadog.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-800">Typical Savings</span>
                  </div>
                  <p className="text-green-700">Most customers report $15–20k/month in CloudWatch savings.</p>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Metric ingestion optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    NAT Gateway usage optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Cross-platform billing cleanup
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* New Relic Integration */}
            <Card className="bg-gray-800 border-gray-700 hover:border-purple-500/50 transition-colors relative overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl">New Relic</CardTitle>
                  <CheckCircle className="w-6 h-6 text-green-600 ml-auto" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 mb-4">We dynamically manage user roles based on real activity.</p>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Smart User Management</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Inactive users are downgraded to basic access</li>
                    <li>• No experience impact</li>
                    <li>• Users are upgraded when they return</li>
                  </ul>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Activity-based user management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Automatic role optimization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Zero user experience impact
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8 py-3">
                  Start Free Assessment
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
