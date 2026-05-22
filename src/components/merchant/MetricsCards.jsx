import { motion } from "framer-motion";
import { HiCube, HiExclamationTriangle, HiCurrencyDollar } from "react-icons/hi2";

export default function MetricsCards({ items }) {
  const totalItems = items.length;
  const outOfStock = items.filter((i) => i.stock === 0).length;
  const totalValue = items.reduce((sum, i) => sum + i.price * i.stock, 0);

  const cards = [
    {
      label: "Total Items",
      value: totalItems,
      icon: HiCube,
      gradient: "from-brand-500 to-accent-violet",
      suffix: "",
    },
    {
      label: "Out of Stock",
      value: outOfStock,
      icon: HiExclamationTriangle,
      gradient: "from-accent-coral to-accent-amber",
      suffix: "",
    },
    {
      label: "Inventory Value",
      value: totalValue.toFixed(2),
      icon: HiCurrencyDollar,
      gradient: "from-accent-emerald to-brand-500",
      suffix: "",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="group relative"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-transparent via-gray-800/30 to-transparent rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
          <div className="relative glass rounded-2xl p-4 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">{card.label}</p>
                <p className="text-xl sm:text-3xl font-bold text-white mt-1 sm:mt-2">
                  {card.label === "Inventory Value" && "₹"}
                  {card.value}
                  {card.suffix}
                </p>
              </div>
              <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${card.gradient} p-2 sm:p-2.5`}>
                <card.icon className="w-full h-full text-white" />
              </div>
            </div>
            <div className={`mt-3 sm:mt-4 h-1 rounded-full bg-gradient-to-r ${card.gradient} opacity-50`} />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
