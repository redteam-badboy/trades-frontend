"use client"

import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"

export default function TradeDetail() {
  const { tradeId } = useParams()
  const navigate = useNavigate()
  const [trade, setTrade] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchTrade = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:3000/api/trades/${tradeId}`)
        if (!response.ok) throw new Error("Failed to fetch trade")
        const data = await response.json()
        setTrade(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchTrade()
  }, [tradeId])

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value)
  }

  const calculateRiskReward = () => {
    if (!trade) return { risk: 0, reward: 0, ratio: 0 }
    const risk = Math.abs(trade.entryPrice - trade.SL)
    const reward = Math.abs(trade.TP - trade.entryPrice)
    const ratio = reward / risk
    return { risk, reward, ratio }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block">
            <div className="w-16 h-16 border-4 border-amber-500/30 border-t-amber-400 rounded-full animate-spin"></div>
          </div>
          <p className="mt-6 text-amber-400 text-lg font-light tracking-wide">Loading trade details...</p>
        </div>
      </div>
    )
  }

  if (error || !trade) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-6">{error || "Trade not found"}</p>
          <button
            onClick={() => navigate("/trades")}
            className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-lg transition-colors"
          >
            Back to Trades
          </button>
        </div>
      </div>
    )
  }

  const { risk, reward, ratio } = calculateRiskReward()
  const isWin = trade.result === "Win"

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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <button
              onClick={() => navigate("/trades")}
              className="flex items-center gap-2 text-amber-400 hover:text-emerald-400 transition-colors mb-6 group"
            >
              <svg
                className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Trades
            </button>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
                  {trade.pair}
                </h1>
                <p className="mt-2 text-amber-200/60">
                  {new Date(trade.date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div
                className={`px-4 py-2 rounded-lg text-lg font-bold ${trade.result === "Win" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}
              >
                {trade.result}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Entry Details */}
            <div className="p-6 rounded-xl border border-amber-500/20 backdrop-blur-sm bg-slate-900/40 hover:border-amber-400/40 transition-colors">
              <h2 className="text-xl font-bold text-amber-300 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-amber-400 to-emerald-400 rounded-full"></span>
                Entry Details
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Entry Price</p>
                  <p className="text-2xl font-bold text-amber-300">{formatCurrency(trade.entryPrice)}</p>
                </div>
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Lot Size</p>
                  <p className="text-xl font-semibold text-emerald-400">{trade.lotSize}</p>
                </div>
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Point of Interest</p>
                  <p className="text-amber-300">{trade.pointOfInterest}</p>
                </div>
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Confirmation</p>
                  <p className="text-amber-300">{trade.confirmation}</p>
                </div>
              </div>
            </div>

            {/* Risk Management */}
            <div className="p-6 rounded-xl border border-emerald-500/20 backdrop-blur-sm bg-slate-900/40 hover:border-emerald-400/40 transition-colors">
              <h2 className="text-xl font-bold text-emerald-300 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-emerald-400 to-amber-400 rounded-full"></span>
                Risk Management
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Stop Loss</p>
                  <p className="text-2xl font-bold text-red-400">{formatCurrency(trade.SL)}</p>
                </div>
                <div>
                  <p className="text-amber-200/60 text-sm mb-1">Take Profit</p>
                  <p className="text-2xl font-bold text-emerald-400">{formatCurrency(trade.TP)}</p>
                </div>
                <div className="pt-2 border-t border-amber-500/10">
                  <p className="text-amber-200/60 text-sm mb-1">Risk Amount</p>
                  <p className="text-lg font-semibold text-red-400">{formatCurrency(risk)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 rounded-xl border border-amber-500/20 backdrop-blur-sm bg-slate-900/40">
              <p className="text-amber-200/60 text-sm mb-2">Reward Amount</p>
              <p className="text-3xl font-bold text-emerald-400">{formatCurrency(reward)}</p>
            </div>
            <div className="p-6 rounded-xl border border-amber-500/20 backdrop-blur-sm bg-slate-900/40">
              <p className="text-amber-200/60 text-sm mb-2">Risk/Reward Ratio</p>
              <p className="text-3xl font-bold text-amber-300">1:{ratio.toFixed(2)}</p>
            </div>
            <div
              className={`p-6 rounded-xl border backdrop-blur-sm bg-slate-900/40 ${isWin ? "border-emerald-500/20" : "border-red-500/20"}`}
            >
              <p className="text-amber-200/60 text-sm mb-2">Total P/L</p>
              <p className={`text-3xl font-bold ${isWin ? "text-emerald-400" : "text-red-400"}`}>
                {formatCurrency(trade.totalPL)}
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="p-6 rounded-xl border border-amber-500/20 backdrop-blur-sm bg-slate-900/40">
            <h2 className="text-xl font-bold text-amber-300 mb-4">Trade Notes</h2>
            <div className="space-y-3">
              <div>
                <p className="text-amber-200/60 text-sm mb-1">Feeling</p>
                <p className="text-amber-300 text-lg">{trade.feeling}</p>
              </div>
              <div className="pt-4 border-t border-amber-500/10">
                <p className="text-amber-200/60 text-sm">Trade ID</p>
                <p className="text-amber-300 font-mono text-sm mt-1">{trade.id}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
