import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Zap, Shield, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <AnimatedBackground />
      <Header />

      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              We're Building the <span className="text-orange-500">FinOps Layer for Observability</span>
            </h1>
            <div className="prose prose-lg text-gray-300 max-w-none">
              <p className="text-xl leading-relaxed mb-6">
                Observability platforms are designed for insight, not for cost efficiency. That's where MetricsZero
                comes in.
              </p>
              <p className="text-xl leading-relaxed mb-6">
                We're a team of engineers, data scientists, and cloud infrastructure experts — helping companies take
                back control of their Datadog, CloudWatch, and New Relic spend.
              </p>
              <p className="text-xl leading-relaxed font-semibold text-white">
                Our mission: Make observability scalable, predictable, and cost-effective.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center text-white mb-12">What Makes Us Different</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors p-6">
                <CardContent className="pt-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-8 h-8 text-blue-600" />
                    <h3 className="text-xl font-semibold">Built with cost governance in mind</h3>
                  </div>
                  <p className="text-gray-300">
                    Every feature is designed to give you granular control over your observability spending without
                    sacrificing visibility.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors p-6">
                <CardContent className="pt-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Zap className="w-8 h-8 text-purple-600" />
                    <h3 className="text-xl font-semibold">Powered by ML-driven detection algorithms</h3>
                  </div>
                  <p className="text-gray-300">
                    Our machine learning models continuously analyze your metrics to identify optimization opportunities
                    in real-time.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors p-6">
                <CardContent className="pt-0">
                  <div className="flex items-center gap-3 mb-4">
                    <Shield className="w-8 h-8 text-green-600" />
                    <h3 className="text-xl font-semibold">No code changes required</h3>
                  </div>
                  <p className="text-gray-300">
                    Integrate seamlessly with your existing observability stack. No disruption to your development
                    workflow.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors p-6">
                <CardContent className="pt-0">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-8 h-8 text-orange-600" />
                    <h3 className="text-xl font-semibold">Performance-based pricing</h3>
                  </div>
                  <p className="text-gray-300">
                    You only pay when we save you money. Our success is directly tied to your cost reductions.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-3">
                  Contact Us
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
