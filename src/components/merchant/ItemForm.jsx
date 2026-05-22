import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiXMark, HiPhoto } from "react-icons/hi2";

const categories = ["Electronics", "Groceries", "Handicrafts", "Clothing", "Books", "Home & Garden", "Other"];

export default function ItemForm({ item, onSubmit, onClose }) {
  const [form, setForm] = useState({
    name: "",
    category: "Electronics",
    price: "",
    stock: "",
    description: "",
    imageUrl: "",
  });

  useEffect(() => {
    if (item) {
      setForm({
        name: item.name || "",
        category: item.category || "Electronics",
        price: String(item.price || ""),
        stock: String(item.stock || ""),
        description: item.description || "",
        imageUrl: item.imageUrl || "",
      });
    }
  }, [item]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.price || form.stock === "") return;
    onSubmit({
      ...item,
      name: form.name,
      category: form.category,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      description: form.description,
      imageUrl: form.imageUrl,
      createdAt: item?.createdAt || Date.now(),
    });
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          initial={{ opacity: 0, y: "100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="glass rounded-t-3xl sm:rounded-3xl p-5 sm:p-8 w-full sm:max-w-lg max-h-[90vh] overflow-y-auto scrollbar-thin"
        >
          <div className="flex items-center justify-between mb-5 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {item ? "Edit Item" : "Add New Item"}
            </h3>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-800 text-gray-400 hover:text-white transition-all">
              <HiXMark className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Item Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                placeholder="e.g., Wireless Headphones"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Price (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Stock Count</label>
              <input
                type="number"
                min="0"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                placeholder="0"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Image URL</label>
              <div className="relative">
                <HiPhoto className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-5 sm:w-5 text-gray-500" />
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  className="w-full pl-10 sm:pl-12 pr-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
            </div>

            {form.imageUrl && (
              <div className="rounded-xl overflow-hidden h-28 sm:h-32 bg-gray-800">
                <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = "none" }} />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all resize-none"
                placeholder="Describe your item..."
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-6 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium text-sm sm:text-base transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-6 rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white font-semibold text-sm sm:text-base transition-all shadow-lg shadow-brand-600/25"
              >
                {item ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
