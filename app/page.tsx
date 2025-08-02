import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, TrendingDown, DollarSign, BarChart3, Zap, Shield, Database } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CostOptimizationSection } from "@/components/cost-optimization-section"
import { AnimatedBackground } from "@/components/animated-background"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <AnimatedBackground />
      <Header />

      {/* Hero Section - 100vh */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-gray-800 relative">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">
            <Badge className="mb-6 bg-orange-500/10 text-orange-400 border-orange-500/20 text-sm sm:text-base">
              Observability Cost Optimization Platform
            </Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Maximize Your Observability{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">
                Efficiency
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Cut costs across Datadog, CloudWatch, and New Relic — with zero code changes. Advanced ML-driven
              optimization for modern observability stacks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-medium">
                Start Free Assessment
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-600 text-gray-200 hover:bg-gray-800 px-8 py-4 text-lg font-medium bg-transparent"
              >
                See How It Works
              </Button>
            </div>
            <p className="text-sm text-gray-400 mb-8 font-medium">Trusted by Teams Who Care About Efficiency</p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12 opacity-60">
              <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-purple-400" />
                <span className="text-gray-300 font-medium">DATADOG</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-orange-400" />
                <span className="text-gray-300 font-medium">AWS</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-green-400" />
                <span className="text-gray-300 font-medium">NEW RELIC</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Reduced height */}
      <section className="py-20 bg-gray-800/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8">
              <div className="text-5xl sm:text-6xl font-bold text-orange-400 mb-4">{"<1hr"}</div>
              <div className="text-xl text-gray-200 font-medium">Actionable insights</div>
            </div>
            <div className="p-8">
              <div className="text-5xl sm:text-6xl font-bold text-green-400 mb-4">40%</div>
              <div className="text-xl text-gray-200 font-medium">Average cost reduction</div>
            </div>
            <div className="p-8">
              <div className="text-5xl sm:text-6xl font-bold text-blue-400 mb-4">$300K+</div>
              <div className="text-xl text-gray-200 font-medium">Cloud spend managed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Cost Optimization Section - Reduced height */}
      <CostOptimizationSection />

      {/* Why MetricsZero Section - Reduced height */}
      <section className="py-20 bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">Why MetricsZero?</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              Purpose-built for modern observability stacks with enterprise-grade optimization
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gray-800 border-gray-700 hover:border-orange-500/50 transition-colors">
              <CardContent className="p-8">
                <TrendingDown className="w-12 h-12 text-orange-400 mb-6" />
                <h3 className="text-xl font-semibold mb-4 text-white">1 Click, Real Savings</h3>
                <p className="text-gray-300 leading-relaxed">
                  Actionable insights in under an hour. No complex setup, no learning curve.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700 hover:border-green-500/50 transition-colors">
              <CardContent className="p-8">
                <DollarSign className="w-12 h-12 text-green-400 mb-6" />
                <h3 className="text-xl font-semibold mb-4 text-white">40% Avg. Cost Reduction</h3>
                <p className="text-gray-300 leading-relaxed">
                  On top of existing cost management. Proven results across enterprise deployments.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors">
              <CardContent className="p-8">
                <BarChart3 className="w-12 h-12 text-blue-400 mb-6" />
                <h3 className="text-xl font-semibold mb-4 text-white">$300K+ Cloud Spend Managed</h3>
                <p className="text-gray-300 leading-relaxed">
                  And growing. Trusted by teams managing complex observability infrastructures.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section - Reduced height */}
      <section className="py-24 bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></div>
              <span className="text-orange-400 text-sm font-medium">Automated Process</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              Four-step optimization process powered by machine learning and advanced analytics
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent transform -translate-y-1/2"></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Deep Analysis",
                  description:
                    "AI-powered analysis of your observability infrastructure, spending patterns, and usage metrics",
                  icon: "🔍",
                  color: "orange",
                },
                {
                  step: "02",
                  title: "Smart Detection",
                  description:
                    "ML algorithms identify high-cost, low-value metrics and optimization opportunities in real-time",
                  icon: "🧠",
                  color: "blue",
                },
                {
                  step: "03",
                  title: "Auto-Optimization",
                  description:
                    "Automated optimizations using our proprietary ML engine with zero code changes required",
                  icon: "⚡",
                  color: "green",
                },
                {
                  step: "04",
                  title: "Continuous Monitoring",
                  description: "24/7 monitoring and dynamic adjustment for maximum savings and optimal performance",
                  icon: "📊",
                  color: "purple",
                },
              ].map((item, index) => (
                <div key={index} className="relative group">
                  <div className="relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8 hover:border-orange-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/10">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div
                      className={`relative w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold mx-auto mb-6 ${
                        item.color === "orange"
                          ? "bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/25"
                          : item.color === "blue"
                            ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25"
                            : item.color === "green"
                              ? "bg-gradient-to-br from-green-500 to-emerald-500 text-white shadow-lg shadow-green-500/25"
                              : "bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25"
                      }`}
                    >
                      <span className="text-lg font-bold">{item.step}</span>
                    </div>

                    <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform duration-300">
                      {item.icon}
                    </div>

                    <div className="text-center relative z-10">
                      <h3 className="text-lg sm:text-xl font-bold mb-4 text-white group-hover:text-orange-400 transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-500/50 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 font-medium">Ready to optimize?</span>
                </div>
                <Button className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-orange-500/25 transition-all duration-300">
                  Start Your Analysis
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Optimize Section - Reduced height */}
      <section className="py-20 bg-gray-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">What We Optimize</h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              Comprehensive optimization across your entire observability stack
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              "Custom Metrics",
              "High Cardinality Data",
              "Ingestion Volume",
              "Span Data (Ingested & Indexed)",
              "Monitors & RUM",
              "Host Profiling",
              "Double Billing on CloudWatch + Datadog",
              "New Relic User Licensing",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-gray-800/50 rounded-lg border border-gray-700 hover:border-green-500/30 transition-colors"
              >
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span className="text-gray-200 text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section - Reduced height */}
      <section className="py-20 bg-gray-800/30 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <div className="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 via-transparent to-blue-500/5 rounded-3xl"></div>

            <blockquote className="text-xl sm:text-2xl text-gray-200 mb-8 leading-relaxed relative z-10 font-medium">
              "Observability costs were eating our budget. MetricsZero gave us visibility and control — fast."
            </blockquote>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-400 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                AV
              </div>
              <div className="text-center sm:text-left">
                <cite className="text-white font-semibold">Ankur Verma</cite>
                <div className="text-gray-300 text-sm">Sr. Manager, Platform Engineering, Phenom</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA - Reduced height */}
      <section className="py-20 bg-gradient-to-r from-orange-500/10 to-red-500/10 border-t border-gray-700 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            Start Saving on Observability Costs — No Code Required
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join the teams already optimizing their observability spend
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-12 py-4 text-lg font-medium shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 hover:scale-105"
          >
            Begin Free Assessment
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
