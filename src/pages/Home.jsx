"use client"

import { useState, useEffect } from "react"
import { TrendingUp, BarChart3, DollarSign, LineChart, ArrowUpRight, Sparkles, Target, Award } from "lucide-react"

const Home = () => {
  const [counts, setCounts] = useState({
    trades: 0,
    profit: 0,
    users: 0,
    accuracy: 0,
  })

  // Animated counter effect
  useEffect(() => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    const targets = {
      trades: 15420,
      profit: 98.7,
      users: 8500,
      accuracy: 94.2,
    }

    let step = 0
    const timer = setInterval(() => {
      step++
      setCounts({
        trades: Math.floor((targets.trades / steps) * step),
        profit: Number.parseFloat(((targets.profit / steps) * step).toFixed(1)),
        users: Math.floor((targets.users / steps) * step),
        accuracy: Number.parseFloat(((targets.accuracy / steps) * step).toFixed(1)),
      })

      if (step >= steps) clearInterval(timer)
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const currencyPairs = [
    { pair: "EUR/USD", change: "+0.45%", positive: true },
    { pair: "GBP/USD", change: "+0.32%", positive: true },
    { pair: "USD/JPY", change: "-0.18%", positive: false },
    { pair: "AUD/USD", change: "+0.67%", positive: true },
    { pair: "USD/CAD", change: "-0.23%", positive: false },
    { pair: "NZD/USD", change: "+0.51%", positive: true },
  ]

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Advanced Analytics",
      description: "Real-time market analysis powered by AI algorithms",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Smart Trading",
      description: "Automated strategies that maximize your profits",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Precision Signals",
      description: "High-accuracy trading signals delivered instantly",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Proven Results",
      description: "Join thousands of successful traders worldwide",
    },
  ]

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.3; box-shadow: 0 0 20px rgba(212, 175, 55, 0.3); }
          50% { opacity: 0.6; box-shadow: 0 0 40px rgba(212, 175, 55, 0.6); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes ticker {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-glow { animation: pulse-glow 3s ease-in-out infinite; }
        .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), transparent);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
        .animate-ticker { animation: ticker 20s linear infinite; }
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
      `}</style>

      <div className="fixed top-0 left-0 w-full h-screen z-0">
        <img
          src="/ngh.png"
          alt="Trading Background"
          className="w-full h-full object-cover opacity-10"
          onError={(e) => {
            console.log("[v0] Background image failed to load, using fallback")
            e.target.style.display = "none"
          }}
        />
        {/* <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black"></div> */}
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-600/5 rounded-full blur-3xl animate-pulse-glow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse-glow delay-200"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-yellow-400/5 rounded-full blur-3xl animate-pulse-glow delay-400"></div>
      </div>

      {/* Currency Ticker */}
      <div className="relative z-10 bg-black/80 border-b border-yellow-600/20 overflow-hidden">
        <div className="flex animate-ticker whitespace-nowrap py-2">
          {[...currencyPairs, ...currencyPairs, ...currencyPairs].map((item, index) => (
            <div key={index} className="inline-flex items-center mx-8 text-sm">
              <span className="text-yellow-500 font-semibold">{item.pair}</span>
              <span className={`ml-2 ${item.positive ? "text-green-400" : "text-red-400"}`}>{item.change}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        {/* Hero Section */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center gap-2 bg-yellow-600/10 border border-yellow-600/30 rounded-full px-4 py-2 mb-6 animate-slide-up">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm font-medium">Welcome to Elite Trading</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up delay-100">
            <span className="bg-gradient-to-r from-yellow-200 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              Master the Markets
            </span>
            <br />
            <span className="text-white">Achieve Financial Freedom</span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-8 animate-slide-up delay-200">
            Join the elite community of traders who are transforming their financial future. With cutting-edge tools and
            proven strategies, your success story starts here.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
            <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg font-semibold text-black overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50">
              <span className="relative z-10 flex items-center gap-2">
                Start Trading Now
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button className="px-8 py-4 border-2 border-yellow-600/50 rounded-lg font-semibold text-yellow-500 hover:bg-yellow-600/10 hover:border-yellow-500 transition-all duration-300 hover:scale-105">
              Learn More
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16 md:mb-24">
          <div className="bg-gradient-to-br from-yellow-600/10 to-black/50 border border-yellow-600/20 rounded-xl p-6 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 animate-slide-up">
            <div className="flex items-center gap-2 mb-2">
              <LineChart className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-400 text-sm">Total Trades</span>
            </div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-500">{counts.trades.toLocaleString()}+</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-600/10 to-black/50 border border-yellow-600/20 rounded-xl p-6 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 animate-slide-up delay-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-400 text-sm">Avg. Profit</span>
            </div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-500">{counts.profit}%</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-600/10 to-black/50 border border-yellow-600/20 rounded-xl p-6 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 animate-slide-up delay-200">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-400 text-sm">Active Users</span>
            </div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-500">{counts.users.toLocaleString()}+</div>
          </div>

          <div className="bg-gradient-to-br from-yellow-600/10 to-black/50 border border-yellow-600/20 rounded-xl p-6 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-yellow-500/20 animate-slide-up delay-300">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-400 text-sm">Accuracy</span>
            </div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-500">{counts.accuracy}%</div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            <span className="bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
              Why Choose Us
            </span>
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Experience the power of professional trading tools designed for your success
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-yellow-600/5 to-black/50 border border-yellow-600/20 rounded-xl p-6 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-600/20 to-yellow-500/10 rounded-lg flex items-center justify-center mb-4 text-yellow-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-yellow-500/50">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-yellow-500 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative bg-gradient-to-r from-yellow-600/10 via-yellow-500/10 to-yellow-600/10 border border-yellow-600/30 rounded-2xl p-8 md:p-12 text-center overflow-hidden">
          <div className="absolute inset-0 animate-shimmer"></div>
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-yellow-200 to-yellow-500 bg-clip-text text-transparent">
                Ready to Transform Your Trading?
              </span>
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of successful traders who trust our platform. Start your journey to financial freedom
              today.
            </p>
            <button className="group relative px-10 py-5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-lg font-bold text-black text-lg overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-yellow-500/50">
              <span className="relative z-10 flex items-center gap-2">
                Get Started Free
                <Sparkles className="w-5 h-5 animate-float" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-yellow-600/20 mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-gray-400">
          <p className="text-sm">
            © 2025 <span className="text-yellow-500 font-semibold">Makhosi Ncube</span>. All rights reserved.
          </p>
          <p className="text-xs mt-2 opacity-70">
            Trading involves risk. Past performance does not guarantee future results.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Home
