import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, Eye, UserCheck, Mail } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      <AnimatedBackground />
      <Header />

      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-6 bg-blue-500/10 text-blue-400 border-blue-500/20">Privacy & Security</Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-white">Privacy Policy</h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto">
              We are committed to protecting your privacy and ensuring that your data remains secure.
            </p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-6 sm:p-8 mb-12">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-blue-400" />
                <h2 className="text-xl font-bold text-blue-400 m-0">Our Commitment</h2>
              </div>
              <p className="text-gray-200 leading-relaxed m-0">
                This Privacy Policy outlines how we handle your data when you use our product that connects Datadog, AWS
                CloudWatch, and New Relic to optimize your observability costs.
              </p>
            </div>

            <div className="space-y-12">
              {/* Data Collection and Usage */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Eye className="w-6 h-6 text-green-400" />
                  <h2 className="text-2xl font-bold text-white m-0">Data Collection and Usage</h2>
                </div>
                <p className="text-gray-200 leading-relaxed mb-4">
                  Our product accesses metrics stored in Datadog, AWS CloudWatch, and New Relic solely for the purpose
                  of optimizing metrics cardinality, spans, and profiling.
                </p>
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                  <p className="text-green-200 font-medium m-0">
                    We do not collect any personal identifiable information (PII) from these services.
                  </p>
                </div>
              </div>

              {/* Data Security */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="w-6 h-6 text-orange-400" />
                  <h2 className="text-2xl font-bold text-white m-0">Data Security</h2>
                </div>
                <p className="text-gray-200 leading-relaxed mb-4">
                  All data transmitted between your services and our platform is encrypted using industry-standard
                  encryption protocols.
                </p>
                <p className="text-gray-200 leading-relaxed">
                  We implement robust security measures to safeguard your data against unauthorized access, alteration,
                  disclosure, or destruction.
                </p>
              </div>

              {/* No Data Sharing */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-6 h-6 text-purple-400" />
                  <h2 className="text-2xl font-bold text-white m-0">No Data Sharing</h2>
                </div>
                <p className="text-gray-200 leading-relaxed mb-4">
                  We do not share, sell, or rent your data to any third parties. Access to your data is strictly limited
                  to authorized personnel who require it to operate, develop, or improve our services.
                </p>
                <p className="text-gray-200 leading-relaxed">
                  All such personnel are bound by strict confidentiality obligations.
                </p>
              </div>

              {/* User Control */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <UserCheck className="w-6 h-6 text-cyan-400" />
                  <h2 className="text-2xl font-bold text-white m-0">User Control</h2>
                </div>
                <p className="text-gray-200 leading-relaxed mb-4">
                  You have full control over your data and can disconnect our access to your Datadog, AWS CloudWatch,
                  and New Relic accounts at any time.
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
                  <p className="text-cyan-200 font-medium m-0">
                    Upon disconnection, all associated data is promptly deleted from our servers.
                  </p>
                </div>
              </div>

              {/* Contact Us */}
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Mail className="w-6 h-6 text-red-400" />
                  <h2 className="text-2xl font-bold text-white m-0">Contact Us</h2>
                </div>
                <p className="text-gray-200 leading-relaxed mb-4">
                  If you have any questions or concerns about our Privacy Policy or data handling practices, please
                  contact us at{" "}
                  <a href="mailto:support@metricszero.com" className="text-orange-400 hover:text-orange-300 underline">
                    support@metricszero.com
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="bg-gray-800/30 border border-gray-700 rounded-2xl p-6 sm:p-8 mt-12">
              <p className="text-gray-300 leading-relaxed mb-4">
                By using our services, you agree to this Privacy Policy. We may update this policy from time to time,
                and we will notify you of any significant changes by posting the new policy on this page.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="font-medium">Last updated:</span>
                <span>September 16, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
