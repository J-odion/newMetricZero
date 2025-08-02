import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BookOpen,
  Zap,
  Database,
  Shield,
  Users,
  ExternalLink,
  Copy,
  ChevronRight,
  Clock,
  CheckCircle,
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import Link from "next/link"

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <AnimatedBackground />
      <Header />

      <div className="pt-16 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800/50 border-r border-gray-700 min-h-screen sticky top-16">
          <div className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-5 h-5 text-orange-400" />
              <span className="font-semibold">Documentation</span>
            </div>

            <nav className="space-y-1">
              <div className="pb-2">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Getting Started</div>
                <ul className="space-y-1">
                  <li>
                    <a
                      href="#introduction"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-orange-400 bg-orange-500/10 rounded-md"
                    >
                      <ChevronRight className="w-3 h-3" />
                      Introduction
                    </a>
                  </li>
                  <li>
                    <a
                      href="#quick-start"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-orange-400 hover:bg-gray-700/50 rounded-md transition-colors"
                    >
                      <ChevronRight className="w-3 h-3" />
                      Quick Start
                    </a>
                  </li>
                </ul>
              </div>

              <div className="pb-2">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Integrations</div>
                <ul className="space-y-1">
                  <li>
                    <a
                      href="#datadog"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-orange-400 hover:bg-gray-700/50 rounded-md transition-colors"
                    >
                      <Database className="w-3 h-3 text-purple-400" />
                      Datadog
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cloudwatch"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-orange-400 hover:bg-gray-700/50 rounded-md transition-colors"
                    >
                      <Shield className="w-3 h-3 text-orange-400" />
                      AWS CloudWatch
                    </a>
                  </li>
                  <li>
                    <a
                      href="#newrelic"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-orange-400 hover:bg-gray-700/50 rounded-md transition-colors"
                    >
                      <Users className="w-3 h-3 text-green-400" />
                      New Relic
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8 max-w-4xl">
          <div className="mb-8">
            <Badge className="mb-4 bg-orange-500/10 text-orange-400 border-orange-500/20">Documentation</Badge>
            <h1 className="text-4xl font-bold mb-4">Getting Started</h1>
            <p className="text-xl text-gray-400">
              Complete guide to setting up and optimizing your observability costs
            </p>
            <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Last updated on April 15, 2025
              </div>
            </div>
          </div>

          {/* Introduction Section */}
          <section id="introduction" className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Zap className="w-8 h-8 text-orange-400" />
              Introduction
            </h2>
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Welcome to our cost-saving observability solution! By connecting Datadog, AWS CloudWatch, and New Relic,
                our product optimizes metrics cardinality, spans, and profiling to significantly reduce your
                observability costs.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                This documentation will guide you through setting up each service and integrating them with our
                platform.
              </p>
              <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-6 mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-orange-400" />
                  <span className="font-semibold text-orange-400">Let's get started!</span>
                </div>
                <p className="text-gray-300">
                  Ready to optimize your observability stack and start saving costs? Follow our quick start guide below.
                </p>
              </div>
            </div>
          </section>

          {/* Quick Start Section */}
          <section id="quick-start" className="mb-12">
            <h2 className="text-3xl font-bold mb-8">Quick Start</h2>
            <div className="grid gap-6">
              {/* Datadog Setup */}
              <Card id="datadog" className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-purple-400" />
                    </div>
                    Setting Up Datadog
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ol className="space-y-4 text-gray-300">
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <span className="font-medium">Log in to your Datadog account.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0 mt-0.5">
                        2
                      </div>
                      <div>
                        <span className="font-medium">Navigate to Integrations → APIs.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0 mt-0.5">
                        3
                      </div>
                      <div>
                        <span className="font-medium">Click on "New API Key" and give it a name.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0 mt-0.5">
                        4
                      </div>
                      <div>
                        <span className="font-medium">Copy the generated API key.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-sm font-bold text-purple-400 flex-shrink-0 mt-0.5">
                        5
                      </div>
                      <div>
                        <span className="font-medium">
                          In our platform, go to the Datadog Integration section and paste the API key.
                        </span>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-600">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-400">API Key Format</span>
                      <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                        <Copy className="w-3 h-3" />
                      </Button>
                    </div>
                    <code className="text-sm text-green-400">dd_api_key_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx</code>
                  </div>
                </CardContent>
              </Card>

              {/* CloudWatch Setup */}
              <Card id="cloudwatch" className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                      <Shield className="w-5 h-5 text-orange-400" />
                    </div>
                    Configuring AWS CloudWatch
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ol className="space-y-4 text-gray-300">
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <span className="font-medium">Log in to the AWS Management Console.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0 mt-0.5">
                        2
                      </div>
                      <div>
                        <span className="font-medium">
                          Navigate to IAM → Users and create a new user with programmatic access.
                        </span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0 mt-0.5">
                        3
                      </div>
                      <div>
                        <span className="font-medium">Attach the CloudWatchReadOnlyAccess policy to the user.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0 mt-0.5">
                        4
                      </div>
                      <div>
                        <span className="font-medium">Save the Access Key ID and Secret Access Key.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0 mt-0.5">
                        5
                      </div>
                      <div>
                        <span className="font-medium">
                          In our platform, go to the CloudWatch Integration section and enter the credentials.
                        </span>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-4 h-4 text-blue-400" />
                      <span className="font-medium text-blue-400">Security Note</span>
                    </div>
                    <p className="text-sm text-gray-300">
                      We recommend using read-only access policies to ensure your AWS resources remain secure.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* New Relic Setup */}
              <Card id="newrelic" className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-green-400" />
                    </div>
                    Integrating New Relic
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ol className="space-y-4 text-gray-300">
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-sm font-bold text-green-400 flex-shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <span className="font-medium">Log in to your New Relic account.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-sm font-bold text-green-400 flex-shrink-0 mt-0.5">
                        2
                      </div>
                      <div>
                        <span className="font-medium">Navigate to API Keys under the account settings.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-sm font-bold text-green-400 flex-shrink-0 mt-0.5">
                        3
                      </div>
                      <div>
                        <span className="font-medium">Click on "Create a key" and select "Ingest - License key".</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-sm font-bold text-green-400 flex-shrink-0 mt-0.5">
                        4
                      </div>
                      <div>
                        <span className="font-medium">Copy the generated key.</span>
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center text-sm font-bold text-green-400 flex-shrink-0 mt-0.5">
                        5
                      </div>
                      <div>
                        <span className="font-medium">
                          In our platform, go to the New Relic Integration section and input the key.
                        </span>
                      </div>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Next Steps */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6">Next Steps</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gray-800 border-gray-700 hover:border-orange-500/50 transition-colors">
                <CardContent className="p-6">
                  <CheckCircle className="w-8 h-8 text-green-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Start Optimization</h3>
                  <p className="text-gray-400 mb-4">
                    Once your integrations are set up, our ML engine will begin analyzing your observability data.
                  </p>
                  <Link href="/auth/signup">
                    <Button className="bg-orange-500 hover:bg-orange-600">
                      Get Started
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="bg-gray-800 border-gray-700 hover:border-blue-500/50 transition-colors">
                <CardContent className="p-6">
                  <BookOpen className="w-8 h-8 text-blue-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Need Help?</h3>
                  <p className="text-gray-400 mb-4">
                    Our support team is here to help you get the most out of MetricsZero.
                  </p>
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                    >
                      Contact Support
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  )
}
