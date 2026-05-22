import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { HiPlus, HiBuildingStorefront, HiMagnifyingGlass, HiExclamationTriangle, HiArrowDownTray, HiClock, HiHashtag } from "react-icons/hi2";
import { useAuth } from "../context/AuthContext.jsx";
import db from "../db/database.js";
import Sidebar from "../components/merchant/Sidebar.jsx";
import MetricsCards from "../components/merchant/MetricsCards.jsx";
import InventoryTable from "../components/merchant/InventoryTable.jsx";
import ItemForm from "../components/merchant/ItemForm.jsx";

const categoryGradients = {
  Electronics: "from-brand-500 to-accent-violet",
  Groceries: "from-accent-emerald to-brand-500",
  Handicrafts: "from-accent-magenta to-accent-coral",
  Clothing: "from-accent-violet to-accent-magenta",
  Books: "from-merchant-500 to-accent-emerald",
  "Home & Garden": "from-accent-amber to-accent-coral",
  Other: "from-gray-500 to-gray-600",
};

export default function MerchantDashboard() {
  const { user, updateShopId } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "dashboard";

  const [shop, setShop] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [shopForm, setShopForm] = useState({ name: "", phone: "" });

  useEffect(() => {
    if (!user) { navigate("/merchant/login"); return; }
    loadData();
  }, [user]);

  async function loadData() {
    setLoading(true);
    if (user.shopId) {
      const s = await db.shops.get(user.shopId);
      setShop(s || null);
      if (s) {
        setShopForm({ name: s.name, phone: s.phone || "" });
        const allItems = await db.items.where({ shopId: user.shopId }).toArray();
        allItems.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setItems(allItems);
      }
    } else {
      setShop(null);
      setItems([]);
    }
    setLoading(false);
  }

  const handleCreateShop = useCallback(async (e) => {
    e.preventDefault();
    if (!shopForm.name) return;
    const id = await db.shops.add({
      ownerId: user.id,
      name: shopForm.name,
      phone: shopForm.phone,
    });
    await db.users.update(user.id, { shopId: id });
    updateShopId(id);
    await loadData();
  }, [shopForm, user, updateShopId]);

  const handleAddItem = useCallback(async (itemData) => {
    if (editingItem) {
      await db.items.update(editingItem.id, itemData);
    } else {
      await db.items.add({ ...itemData, shopId: user.shopId });
    }
    setShowForm(false);
    setEditingItem(null);
    await loadData();
  }, [editingItem, user]);

  const handleEdit = useCallback((item) => {
    setEditingItem(item);
    setShowForm(true);
  }, []);

  const handleDelete = useCallback(async (id) => {
    await db.items.delete(id);
    await loadData();
  }, []);

  const handleQuickUpdate = useCallback(async (id, stock) => {
    await db.items.update(id, { stock });
    setItems((prev) => prev.map((i) => i.id === id ? { ...i, stock } : i));
  }, []);

  const filteredItems = useMemo(() => {
    let result = items;
    if (tab === "lowstock") {
      result = result.filter((i) => i.stock > 0 && i.stock <= 5);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description?.toLowerCase().includes(q) ||
          i.category.toLowerCase().includes(q)
      );
    }
    return result;
  }, [items, searchQuery, tab]);

  const displayTitle = useMemo(() => {
    if (tab === "lowstock") return "Low Stock Items";
    if (searchQuery) return `Results`;
    return "All Products";
  }, [tab, searchQuery]);

  const handleExport = useCallback(() => {
    const data = filteredItems.map((i) => ({
      name: i.name,
      category: i.category,
      price: i.price,
      stock: i.stock,
      description: i.description,
      sku: `#${String(i.id).padStart(4, "0")}`,
    }));
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${shop?.name || "inventory"}-export.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [filteredItems, shop]);

  const lowStockItems = useMemo(() => {
    return items.filter((i) => i.stock > 0 && i.stock <= 5);
  }, [items]);

  const categoryBreakdown = useMemo(() => {
    const map = {};
    items.forEach((i) => {
      map[i.category] = (map[i.category] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [items]);

  const recentItems = useMemo(() => {
    return items.filter((i) => i.createdAt).slice(0, 5);
  }, [items]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="min-h-screen pt-20 sm:pt-24 px-4 sm:px-6 lg:px-8 pb-10">
        <div className="max-w-md mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-2xl sm:rounded-3xl p-6 sm:p-10"
          >
            <div className="text-center mb-6 sm:mb-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-5 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-magenta flex items-center justify-center">
                <HiBuildingStorefront className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Create Your Shop</h2>
              <p className="text-gray-400 mt-1 sm:mt-2 text-sm sm:text-base">Set up your shop to start managing products</p>
            </div>

            <form onSubmit={handleCreateShop} className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Shop Name</label>
                <input
                  type="text"
                  value={shopForm.name}
                  onChange={(e) => setShopForm({ ...shopForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                  placeholder="e.g., TechVibe Electronics"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5 sm:mb-2">Phone (optional)</label>
                <input
                  type="text"
                  value={shopForm.phone}
                  onChange={(e) => setShopForm({ ...shopForm, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 sm:py-3.5 px-6 rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white font-semibold transition-all shadow-lg shadow-brand-600/25"
              >
                Create Shop
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-10 px-3 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex gap-6">
        <div className="hidden lg:block">
          <Sidebar lowStockCount={lowStockItems.length} />
        </div>

        <div className="flex-1 min-w-0 space-y-4 sm:space-y-6">
          {/* Mobile bottom nav */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pb-3">
            <div className="glass rounded-2xl p-2 flex items-center gap-2">
              <button
                onClick={() => navigate("/merchant/dashboard")}
                className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all ${
                  tab === "dashboard" ? "bg-brand-600/20 text-white" : "text-gray-400"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate("/merchant/dashboard?tab=lowstock")}
                className={`flex-1 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
                  tab === "lowstock" ? "bg-accent-amber/20 text-accent-amber" : "text-gray-400"
                }`}
              >
                <HiExclamationTriangle className="w-3.5 h-3.5" />
                Low Stock
                {lowStockItems.length > 0 && (
                  <span className="text-xs px-1.5 py-0.5 rounded-full bg-accent-amber/20 text-accent-amber">
                    {lowStockItems.length}
                  </span>
                )}
              </button>
              <button
                onClick={handleExport}
                className="flex-1 py-2.5 rounded-xl text-xs font-medium text-gray-400"
              >
                Export
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-0">
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-white truncate">{shop.name}</h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-0.5 sm:mt-1">Your personal inventory portfolio</p>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={handleExport}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-medium text-sm transition-all"
                title="Export inventory as JSON"
              >
                <HiArrowDownTray className="w-4 h-4" />
                Export
              </button>
              <button
                onClick={() => { setEditingItem(null); setShowForm(true); }}
                className="flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-magenta hover:from-brand-500 hover:to-accent-magenta/80 text-white font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-brand-600/25 whitespace-nowrap"
              >
                <HiPlus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Product</span>
                <span className="sm:hidden">Add</span>
              </button>
            </div>
          </div>

          <MetricsCards items={filteredItems} />

          <div className="relative">
            <HiMagnifyingGlass className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-3.5 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-500 text-sm sm:text-base focus:outline-none focus:border-brand-500/50 glow-input transition-all"
            />
          </div>

          {tab === "dashboard" && !searchQuery && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
              <div className="lg:col-span-2">
                <div className="glass rounded-2xl p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <HiClock className="w-4 h-5 sm:w-5 text-brand-400" />
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-300 uppercase tracking-wider">Recent Additions</h3>
                  </div>
                  {recentItems.length === 0 ? (
                    <p className="text-sm text-gray-500">No products added yet</p>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {recentItems.map((item, i) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-xl hover:bg-gray-800/50 transition-colors"
                        >
                          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gray-800 overflow-hidden shrink-0">
                            {item.imageUrl && <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs sm:text-sm font-medium text-white truncate">{item.name}</p>
                            <p className="text-xs text-gray-500">₹{item.price.toFixed(2)} &middot; {item.stock} in stock</p>
                          </div>
                          <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 shrink-0 hidden sm:inline">
                            {item.category}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="glass rounded-2xl p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <HiHashtag className="w-4 h-5 sm:w-5 text-brand-400" />
                    <h3 className="text-xs sm:text-sm font-semibold text-gray-300 uppercase tracking-wider">Categories</h3>
                  </div>
                  {categoryBreakdown.length === 0 ? (
                    <p className="text-sm text-gray-500">No categories yet</p>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {categoryBreakdown.map(([cat, count]) => {
                        const grad = categoryGradients[cat] || "from-gray-500 to-gray-600";
                        const maxCount = categoryBreakdown[0]?.[1] || 1;
                        return (
                          <div key={cat}>
                            <div className="flex items-center justify-between text-xs sm:text-sm mb-1">
                              <span className="text-gray-300 truncate mr-2">{cat}</span>
                              <span className="text-gray-500 font-medium shrink-0">{count}</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-gray-800 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(count / maxCount) * 100}%` }}
                                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                className={`h-full rounded-full bg-gradient-to-r ${grad}`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="pb-20 lg:pb-0">
            <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <h2 className="text-base sm:text-lg font-semibold text-white">{displayTitle}</h2>
              <span className="text-xs sm:text-sm text-gray-400 font-normal">({filteredItems.length} items)</span>
              {tab === "lowstock" && (
                <div className="flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full bg-accent-amber/10 border border-accent-amber/20">
                  <HiExclamationTriangle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent-amber" />
                  <span className="text-xs text-accent-amber font-medium">Restock</span>
                </div>
              )}
            </div>
            <InventoryTable
              items={filteredItems}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onQuickUpdate={handleQuickUpdate}
            />
          </div>
        </div>
      </div>

      {showForm && (
        <ItemForm
          item={editingItem}
          onSubmit={handleAddItem}
          onClose={() => { setShowForm(false); setEditingItem(null); }}
        />
      )}
    </div>
  );
}
