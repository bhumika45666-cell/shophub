import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const isMerchant = location.pathname.startsWith("/merchant");

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="glass mt-2 sm:mt-4 rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2 sm:py-3">
          <div className="flex items-center justify-between gap-2">
            <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-accent-magenta rounded-lg blur opacity-60 group-hover:opacity-100 transition duration-300" />
                <div className="relative w-8 h-8 sm:w-9 sm:h-9 bg-gray-900 rounded-lg flex items-center justify-center font-extrabold text-base sm:text-lg text-white">
                  S
                </div>
              </div>
              <span className="text-lg sm:text-xl font-bold tracking-tight">
                <span className="text-gradient">Shop</span>
                <span className="text-white">Hub</span>
              </span>
            </Link>

            <div className="hidden sm:flex items-center gap-6">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-300 font-medium">Local Database Active</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
              {user ? (
                <>
                  <span className="hidden sm:block text-sm text-gray-400 truncate max-w-[100px]">
                    {user.username}
                  </span>
                  {isMerchant ? (
                    <Link
                      to="/"
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-all whitespace-nowrap"
                    >
                      Home
                    </Link>
                  ) : (
                    <Link
                      to="/merchant/dashboard"
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white transition-all shadow-lg shadow-brand-600/25 whitespace-nowrap"
                    >
                      Dashboard
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 transition-all"
                    title="Logout"
                  >
                    <span className="hidden sm:inline">Logout</span>
                    <svg className="sm:hidden w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {isMerchant ? (
                    <Link
                      to="/"
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-200 transition-all"
                    >
                      Home
                    </Link>
                  ) : (
                    <Link
                      to="/merchant/login"
                      className="px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white transition-all shadow-lg shadow-brand-600/25 whitespace-nowrap"
                    >
                      Merchant Portal
                    </Link>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
