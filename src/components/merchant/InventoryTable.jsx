import { motion, AnimatePresence } from "framer-motion";
import { HiPencil, HiTrash, HiExclamationTriangle } from "react-icons/hi2";

export default function InventoryTable({ items, onEdit, onDelete, onQuickUpdate }) {
  if (!items || items.length === 0) {
    return (
      <div className="glass rounded-2xl p-8 sm:p-12 text-center">
        <p className="text-sm sm:text-base text-gray-400">No items in inventory yet.</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-800/50">
              <th className="text-left px-3 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Item</th>
              <th className="hidden sm:table-cell text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">SKU</th>
              <th className="hidden md:table-cell text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
              <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</th>
              <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Stock</th>
              <th className="text-right px-3 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/30">
            <AnimatePresence>
              {items.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  className="group hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-3 sm:px-6 py-3 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gray-800 overflow-hidden shrink-0">
                        {item.imageUrl && (
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        )}
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-white truncate max-w-[120px] sm:max-w-none">{item.name}</span>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-6 py-4 text-sm text-gray-400 font-mono">#{String(item.id).padStart(4, "0")}</td>
                  <td className="hidden md:table-cell px-6 py-4">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-right text-white font-medium">₹{item.price.toFixed(2)}</td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      {item.stock <= 5 && item.stock > 0 && (
                        <span className="relative flex">
                          <span className="animate-ping absolute inset-0 rounded-full bg-accent-amber/40" />
                          <HiExclamationTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-amber relative" />
                        </span>
                      )}
                      {item.stock === 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                          Out
                        </span>
                      )}
                      <span className={`text-xs sm:text-sm font-medium ${item.stock <= 5 ? "text-accent-amber" : "text-white"}`}>
                        {item.stock}
                      </span>
                      <div className="flex gap-1 ml-1 sm:ml-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => onQuickUpdate(item.id, item.stock + 1)}
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-gray-800 hover:bg-gray-700 text-xs text-gray-300 transition-colors"
                        >
                          +
                        </button>
                        <button
                          onClick={() => onQuickUpdate(item.id, Math.max(0, item.stock - 1))}
                          className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-gray-800 hover:bg-gray-700 text-xs text-gray-300 transition-colors"
                        >
                          -
                        </button>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <button
                        onClick={() => onEdit(item)}
                        className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-brand-400 transition-all"
                      >
                        <HiPencil className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-800 text-gray-500 hover:text-accent-coral transition-all"
                      >
                        <HiTrash className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
