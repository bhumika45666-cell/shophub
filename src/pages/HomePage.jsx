import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiShoppingBag, HiClipboardDocumentList, HiArrowRight, HiUserGroup } from "react-icons/hi2";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }),
};

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <div className="relative pt-24 sm:pt-32 pb-16 sm:pb-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-64 sm:w-96 h-64 sm:h-96 bg-brand-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-64 sm:w-96 h-64 sm:h-96 bg-accent-magenta/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-accent-violet/5 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            className="text-center"
          >
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-brand-500/10 border border-brand-500/20 mb-6 sm:mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-brand-300 font-medium">Local-First Inventory Management</span>
            </motion.div>

            <motion.h1 variants={fadeUp} custom={1} className="text-4xl sm:text-6xl lg:text-8xl font-extrabold tracking-tight leading-none px-2">
              <span className="text-gradient">Manage</span>
              <br />
              <span className="text-white">Your Inventory</span>
            </motion.h1>

            <motion.p variants={fadeUp} custom={2} className="mt-4 sm:mt-6 text-base sm:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed px-4">
              ShopHub helps you organize your products, track stock levels, and build a beautiful
              portfolio for your business. Everything stored locally in your browser.
            </motion.p>

            <motion.div variants={fadeUp} custom={3} className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4">
              <Link
                to="/merchant/login"
                className="group relative w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-2xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white transition-all duration-300 shadow-xl shadow-brand-600/30 hover:shadow-brand-600/50 text-center"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Go to Dashboard
                  <HiArrowRight className="w-4 h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            className="mt-20 sm:mt-32 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 px-2 sm:px-0"
          >
            {[
              {
                icon: HiShoppingBag,
                title: "Add Products",
                desc: "Easily add your products with name, price, stock count, and images. Build your catalog in minutes.",
                gradient: "from-brand-500 to-accent-violet",
              },
              {
                icon: HiClipboardDocumentList,
                title: "Search & Filter",
                desc: "Quickly search through your own products by name or category. Never lose track of what you have.",
                gradient: "from-accent-magenta to-accent-coral",
              },
              {
                icon: HiUserGroup,
                title: "Portfolio View",
                desc: "Your dashboard is your business portfolio. See total items, stock alerts, and inventory value at a glance.",
                gradient: "from-accent-emerald to-brand-500",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                custom={4 + i}
                className="group relative"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-transparent via-gray-800/50 to-transparent rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative glass rounded-2xl p-6 sm:p-8 h-full">
                  <div className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-2.5 sm:p-3 mb-4 sm:mb-5`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">{feature.title}</h3>
                  <p className="text-sm sm:text-base text-gray-400 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
