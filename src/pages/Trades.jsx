"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function Trades() {
  const [trades, setTrades] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchTrades = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://trades-backend-five.vercel.app/api/trades")
        if (!response.ok) throw new Error("Failed to fetch trades")
        const data = await response.json()
        setTrades(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTrades()
  }, [])

  const getResultColor = (result) => {
    if (result === "Win") return "text-emerald-400"
    if (result === "Loss") return "text-red-400"
    return "text-amber-400"
  }

  const getResultBgColor = (result) => {
    if (result === "Win") return "bg-emerald-500/10 border-emerald-500/30"
    if (result === "Loss") return "bg-red-500/10 border-red-500/30"
    return "bg-amber-500/10 border-amber-500/30"
  }

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="w-16 h-16 border-4 border-amber-500/30 border-t-amber-400 rounded-full animate-spin"></div>
          </div>
          <p className="mt-6 text-amber-400 text-lg font-light tracking-wide">Loading trades...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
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
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="border-b border-amber-500/20 backdrop-blur-sm bg-slate-950/50 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                  Trading Portfolio
                </h1>
                <p className="mt-2 text-amber-200/60 text-sm sm:text-base">
                  Track and analyze your trading performance
                </p>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-3xl font-bold text-emerald-400">{trades.length}</div>
                <p className="text-amber-200/60 text-sm">Total Trades</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {error && (
            <div className="mb-8 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400">
              Error: {error}
            </div>
          )}

          {trades.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-amber-200/60 text-lg">No trades found. Start trading to see your portfolio here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trades.map((trade) => (
                <div key={trade.id} onClick={() => navigate(`/trades/${trade.id}`)} className="group cursor-pointer">
                  <div
                    className={`relative h-full p-6 rounded-xl border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${getResultBgColor(trade.result)} backdrop-blur-sm bg-slate-900/40 border-amber-500/20 hover:border-emerald-400/50`}
                  >
                    {/* Glow effect on hover */}
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-emerald-500/10 to-amber-500/10 pointer-events-none"></div>

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-amber-300">{trade.pair}</h3>
                          <p className="text-amber-200/50 text-sm mt-1">{new Date(trade.date).toLocaleDateString()}</p>
                        </div>
                        <div
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${getResultBgColor(trade.result)} ${getResultColor(trade.result)} border`}
                        >
                          {trade.result}
                        </div>
                      </div>

                      {/* Price Info */}
                      <div className="space-y-3 mb-6 pb-6 border-b border-amber-500/10">
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">Entry Price</span>
                          <span className="text-amber-300 font-semibold">{formatCurrency(trade.entryPrice)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">Stop Loss</span>
                          <span className="text-red-400 font-semibold">{formatCurrency(trade.SL)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">Take Profit</span>
                          <span className="text-emerald-400 font-semibold">{formatCurrency(trade.TP)}</span>
                        </div>
                      </div>

                      {/* Performance */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">P/L</span>
                          <span
                            className={`text-lg font-bold ${trade.totalPL >= 0 ? "text-emerald-400" : "text-red-400"}`}
                          >
                            {formatCurrency(trade.totalPL)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">Lot Size</span>
                          <span className="text-amber-300 font-semibold">{trade.lotSize}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-amber-200/60 text-sm">Feeling</span>
                          <span className="text-emerald-300 text-sm">{trade.feeling}</span>
                        </div>
                      </div>

                      {/* Click indicator */}
                      <div className="mt-6 pt-4 border-t border-amber-500/10 flex items-center justify-between text-amber-400/60 group-hover:text-emerald-400 transition-colors">
                        <span className="text-xs font-medium">View Details</span>
                        <svg
                          className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
