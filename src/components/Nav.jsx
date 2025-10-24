import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Home, TrendingUp, BarChart3, LayoutDashboard, Menu, X, Sparkles } from "lucide-react"

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  const navLinks = [
    { name: "Home", path: "/pages/home", icon: Home },
    { name: "Trades", path: "/pages/trades", icon: TrendingUp },
    { name: "Analysis", path: "/pages/analysis", icon: BarChart3 },
    { name: "Dashboard", path: "/pages/dashboard", icon: LayoutDashboard },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <>
      <style>{`
        @keyframes glow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
      `}</style>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/95 backdrop-blur-xl shadow-2xl shadow-yellow-500/10 border-b border-yellow-500/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <Link to="/pages/home" className="flex items-center gap-3 group relative">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-lg blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-glow" />
                <div className="relative bg-gradient-to-br from-yellow-400 to-yellow-600 p-2.5 rounded-lg shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <Sparkles className="w-6 h-6 text-black" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent group-hover:from-yellow-300 group-hover:to-yellow-500 transition-all duration-300">
                  Makhosi Ncube
                </span>
                <span className="text-xs text-yellow-500/70 font-medium tracking-wider">TRADING EXCELLENCE</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon
                const active = isActive(link.path)
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`relative group px-5 py-2.5 rounded-lg font-medium transition-all duration-300 flex items-center gap-2  ${
                      active ? "text-black" : "text-yellow-100/80 hover:text-yellow-400"
                    }`}
                  >
                    {/* Active background with glow */}
                    {active && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-lg blur-md opacity-60 animate-glow" />
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg shadow-2xl shadow-yellow-500/50" />
                      </>
                    )}

                    {/* Hover effect */}
                    {!active && (
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-yellow-500/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 " />
                    )}

                    {/* Content */}
                    <Icon
                      className={`w-4 h-4 relative z-10 transition-transform duration-300 ${active ? "scale-110" : "group-hover:scale-110"}`}
                    />
                    <span className="relative z-10">{link.name}</span>

                    {/* Underline animation */}
                    <div
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                )
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden relative p-2 rounded-lg text-yellow-400 hover:text-yellow-300 transition-colors duration-300 group"
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 bg-yellow-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {isOpen ? (
                <X className="w-6 h-6 relative z-10 transition-transform duration-300 rotate-90" />
              ) : (
                <Menu className="w-6 h-6 relative z-10 transition-transform duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-2 bg-gradient-to-b from-black/98 to-black/95 backdrop-blur-xl border-t border-yellow-500/20 shadow-2xl shadow-yellow-500/10">
            {navLinks.map((link, index) => {
              const Icon = link.icon
              const active = isActive(link.path)
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`relative group flex items-center gap-3 px-4 py-3.5 rounded-lg font-medium transition-all duration-300 ${
                    active ? "text-black" : "text-yellow-100/80 hover:text-yellow-400"
                  }`}
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animation: isOpen ? "slideInRight 0.3s ease-out forwards" : "none",
                  }}
                >
                  {/* Active background */}
                  {active && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 rounded-lg blur-sm opacity-50" />
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg shadow-xl shadow-yellow-500/30" />
                    </>
                  )}

                  {/* Hover effect */}
                  {!active && (
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/10 to-yellow-500/0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  )}

                  {/* Icon with glow */}
                  <div className="relative">
                    {active && <div className="absolute inset-0 bg-yellow-400 rounded-full blur-md opacity-60" />}
                    <Icon
                      className={`w-5 h-5 relative z-10 transition-transform duration-300 ${active ? "scale-110" : "group-hover:scale-110"}`}
                    />
                  </div>

                  {/* Text */}
                  <span className="relative z-10 text-base">{link.name}</span>

                  {/* Active indicator */}
                  {active && (
                    <div className="ml-auto relative z-10">
                      <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                    </div>
                  )}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Decorative bottom border glow */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent" />
      </nav>
    </>
  )
}

export default Navigation
