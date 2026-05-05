import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Shield, TrendingUp } from "lucide-react";

export const Landing = () => {
  return (
    <div className="bg-navy-900 text-navy-100 min-h-screen font-plex-sans">
      {/* Navbar */}
      <nav className="bg-navy-900 border-b border-electric-500/20 px-6 py-4 flex items-center justify-between sticky top-0 z-40">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-electric-500 to-amber-500 rounded flex items-center justify-center">
            <span className="text-navy-900 font-bold text-lg">PL</span>
          </div>
          <span className="font-syne font-bold text-xl text-electric-300 hidden sm:inline">
            PolicyLens
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <a
            href="#features"
            className="text-navy-300 hover:text-electric-400 transition"
          >
            Features
          </a>
          <a
            href="#about"
            className="text-navy-300 hover:text-electric-400 transition"
          >
            About
          </a>
          <Link
            to="/home"
            className="bg-gradient-to-r from-electric-500 to-amber-500 text-navy-900 px-6 py-2 rounded font-semibold hover:shadow-lg hover:shadow-electric-500/50 transition"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 lg:py-32">
        {/* Background gradient elements */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-electric-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-40 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6">
            <h1 className="text-4xl lg:text-6xl font-bold font-syne">
              <span className="bg-gradient-to-r from-electric-400 via-amber-400 to-electric-300 bg-clip-text text-transparent">
                Track Policy Changes
              </span>
              <br />
              <span className="text-navy-100">in Real-Time</span>
            </h1>

            <p className="text-lg text-navy-300 max-w-lg">
              PolicyLens empowers you to stay informed about government policy
              changes that matter to you. Monitor, analyze, and understand
              policy developments with intelligent tracking and insights.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/home"
                className="bg-gradient-to-r from-electric-500 to-electric-600 hover:shadow-lg hover:shadow-electric-500/50 text-navy-900 px-8 py-3 rounded font-semibold flex items-center gap-2 transition transform hover:scale-105"
              >
                Explore Policies <ArrowRight size={20} />
              </Link>
              <button className="border-2 border-electric-500/50 hover:border-electric-400 text-electric-400 hover:text-electric-300 px-8 py-3 rounded font-semibold transition">
                Learn More
              </button>
            </div>
          </div>

          {/* Right side - Hero illustration */}
          <div className="relative h-96 lg:h-full flex items-center justify-center">
            <div className="relative w-full max-w-sm">
              {/* Floating cards effect */}
              <div className="absolute top-0 left-0 w-48 h-32 bg-gradient-to-br from-electric-500/20 to-electric-400/10 rounded-lg border border-electric-500/30 backdrop-blur-sm p-4 transform -rotate-6 shadow-xl">
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={18} className="text-electric-400" />
                  <span className="text-sm font-semibold text-electric-300">
                    Real-Time Updates
                  </span>
                </div>
                <p className="text-xs text-navy-300">
                  Get instant notifications about policy changes
                </p>
              </div>

              <div className="absolute bottom-0 right-0 w-48 h-32 bg-gradient-to-br from-amber-500/20 to-amber-400/10 rounded-lg border border-amber-500/30 backdrop-blur-sm p-4 transform rotate-6 shadow-xl">
                <div className="flex items-center gap-2 mb-3">
                  <TrendingUp size={18} className="text-amber-400" />
                  <span className="text-sm font-semibold text-amber-300">
                    Impact Analysis
                  </span>
                </div>
                <p className="text-xs text-navy-300">
                  Understand policy impact and trends
                </p>
              </div>

              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-56 h-40 bg-gradient-to-br from-navy-800/50 to-navy-700/30 rounded-xl border border-electric-500/20 backdrop-blur-md flex items-center justify-center">
                <div className="text-center">
                  <Shield
                    size={48}
                    className="text-electric-400 mx-auto mb-3"
                  />
                  <p className="text-sm text-navy-300">
                    Intelligent Policy Tracking
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="px-6 py-20 bg-navy-800/50 border-y border-electric-500/20"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold font-syne text-center mb-12">
            Why Choose PolicyLens?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "Real-Time Monitoring",
                description:
                  "Stay updated with instant notifications whenever government policies are updated or changed.",
              },
              {
                icon: TrendingUp,
                title: "Impact Analysis",
                description:
                  "Understand the potential impact of policies with detailed analysis and trend tracking.",
              },
              {
                icon: Shield,
                title: "Secure & Reliable",
                description:
                  "Built with privacy in mind, your preferences and data are securely managed.",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-navy-900/50 border border-electric-500/20 rounded-lg p-8 hover:border-electric-500/50 hover:bg-navy-900/80 transition group"
              >
                <feature.icon className="w-12 h-12 text-electric-400 mb-4 group-hover:text-amber-400 transition" />
                <h3 className="text-xl font-semibold text-navy-100 mb-3 font-syne">
                  {feature.title}
                </h3>
                <p className="text-navy-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold font-syne text-center mb-8">
            About PolicyLens
          </h2>

          <div className="bg-navy-800/30 border border-electric-500/20 rounded-lg p-8 lg:p-12 space-y-6">
            <p className="text-lg text-navy-200">
              PolicyLens is a comprehensive policy tracking platform designed to
              keep citizens, businesses, and organizations informed about
              government policy changes. In today's rapidly evolving policy
              landscape, staying updated is crucial for making informed
              decisions.
            </p>

            <p className="text-lg text-navy-200">
              Our platform uses advanced technology to aggregate, analyze, and
              deliver policy information in real-time. Whether you're a policy
              maker, business professional, or an engaged citizen, PolicyLens
              provides the insights you need to understand policy developments
              and their implications.
            </p>

            <div className="bg-gradient-to-r from-electric-500/10 to-amber-500/10 border border-electric-500/30 rounded-lg p-6">
              <p className="text-navy-100 italic">
                "An informed society is a prepared society. PolicyLens makes
                staying informed about government policies accessible to
                everyone."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-20 bg-gradient-to-r from-electric-500/5 to-amber-500/5 border-y border-electric-500/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-syne mb-6">
            Ready to Stay Informed?
          </h2>
          <p className="text-xl text-navy-300 mb-8">
            Start tracking policies that matter to you today.
          </p>
          <Link
            to="/home"
            className="inline-block bg-gradient-to-r from-electric-500 to-electric-600 hover:shadow-lg hover:shadow-electric-500/50 text-navy-900 px-8 py-4 rounded font-bold text-lg flex items-center gap-2 transition transform hover:scale-105 mx-auto"
          >
            Launch PolicyLens <ArrowRight size={24} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-950/50 border-t border-electric-500/20 px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-electric-500 to-amber-500 rounded flex items-center justify-center">
                  <span className="text-navy-900 font-bold text-xs">PL</span>
                </div>
                <span className="font-syne font-bold text-electric-300">
                  PolicyLens
                </span>
              </div>
              <p className="text-navy-400 text-sm">
                Government Policy Change Tracker
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-navy-100 mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-navy-400">
                <li>
                  <a
                    href="#features"
                    className="hover:text-electric-400 transition"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-electric-400 transition"
                  >
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-navy-100 mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-navy-400">
                <li>
                  <a href="#" className="hover:text-electric-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-electric-400 transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-navy-700/50 pt-6 text-center text-navy-500 text-sm">
            <p>&copy; 2024 PolicyLens. All rights reserved.</p>
            <p className="text-xs mt-2">
              Data is for demonstration purposes only
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
