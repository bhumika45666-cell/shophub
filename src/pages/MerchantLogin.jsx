import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiEye, HiEyeSlash, HiArrowRight, HiUser, HiLockClosed, HiEnvelope } from "react-icons/hi2";
import { useAuth } from "../context/AuthContext.jsx";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function MerchantLogin() {
  const [flipped, setFlipped] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [signupForm, setSignupForm] = useState({ username: "", email: "", password: "", confirm: "" });

  const { login, signup } = useAuth();
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    if (!loginForm.username.trim() || !loginForm.password.trim()) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      await login(loginForm.username.trim(), loginForm.password);
      navigate("/merchant/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSignup(e) {
    e.preventDefault();
    setError("");

    if (!signupForm.username.trim() || !signupForm.email.trim() || !signupForm.password.trim() || !signupForm.confirm.trim()) {
      setError("Please fill in all fields");
      return;
    }
    if (signupForm.username.trim().length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    if (!isValidEmail(signupForm.email.trim())) {
      setError("Please enter a valid email address");
      return;
    }
    if (signupForm.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (signupForm.password !== signupForm.confirm) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      await signup({ username: signupForm.username.trim(), email: signupForm.email.trim(), password: signupForm.password });
      navigate("/merchant/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-3 sm:px-4 py-24 sm:py-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-56 sm:w-72 h-56 sm:h-72 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-56 sm:w-72 h-56 sm:h-72 bg-accent-magenta/10 rounded-full blur-3xl" />
      </div>

      <div className="perspective-1000 w-full max-w-md">
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="preserve-3d relative"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Login Card */}
          <div
            className={`backface-hidden w-full ${flipped ? "absolute inset-0" : "relative"}`}
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-800/50">
              <div className="text-center mb-6 sm:mb-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-magenta flex items-center justify-center">
                  <HiUser className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">Welcome Back</h2>
                <p className="text-gray-400 mt-1 text-sm sm:text-base">Sign in to your merchant account</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Username</label>
                  <div className="relative">
                    <HiUser className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type="text"
                      value={loginForm.username}
                      onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="Enter your username"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Password</label>
                  <div className="relative">
                    <HiLockClosed className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPassword ? <HiEyeSlash className="w-4 h-4 sm:w-5 sm:h-5" /> : <HiEye className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-brand-600/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Sign In
                      <HiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 sm:mt-6 text-center">
                <button
                  onClick={() => { setFlipped(true); setError(""); }}
                  className="text-sm text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Don't have an account? <span className="font-semibold">Sign up</span>
                </button>
              </div>
            </div>
          </div>

          {/* Signup Card */}
          <div
            className={`backface-hidden w-full ${!flipped ? "absolute inset-0" : "relative"}`}
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <div className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-800/50">
              <div className="text-center mb-6 sm:mb-8">
                <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 rounded-2xl bg-gradient-to-br from-accent-emerald to-brand-500 flex items-center justify-center">
                  <HiUser className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">Create Account</h2>
                <p className="text-gray-400 mt-1 text-sm sm:text-base">Register your merchant account</p>
              </div>

              <form onSubmit={handleSignup} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Username</label>
                  <div className="relative">
                    <HiUser className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type="text"
                      value={signupForm.username}
                      onChange={(e) => setSignupForm({ ...signupForm, username: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="Choose a username"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Email</label>
                  <div className="relative">
                    <HiEnvelope className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type="email"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Password</label>
                  <div className="relative">
                    <HiLockClosed className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signupForm.password}
                      onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-10 sm:pr-12 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="At least 6 characters"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPassword ? <HiEyeSlash className="w-4 h-4 sm:w-5 sm:h-5" /> : <HiEye className="w-4 h-4 sm:w-5 sm:h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Confirm Password</label>
                  <div className="relative">
                    <HiLockClosed className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signupForm.confirm}
                      onChange={(e) => setSignupForm({ ...signupForm, confirm: e.target.value })}
                      className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm"
                    >
                      {error}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-gradient-to-r from-accent-emerald to-brand-600 hover:from-accent-emerald/80 hover:to-brand-500 text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-accent-emerald/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <HiArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-5 sm:mt-6 text-center">
                <button
                  onClick={() => { setFlipped(false); setError(""); }}
                  className="text-sm text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Already have an account? <span className="font-semibold">Sign in</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
