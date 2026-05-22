import { Link, useLocation } from "react-router-dom";
import { HiSquares2X2, HiShoppingBag, HiArrowRightOnRectangle, HiExclamationTriangle } from "react-icons/hi2";
import { useAuth } from "../../context/AuthContext.jsx";

const links = [
  { to: "/merchant/dashboard", icon: HiSquares2X2, label: "Dashboard" },
  { to: "/merchant/dashboard?tab=products", icon: HiShoppingBag, label: "Products" },
];

export default function Sidebar({ lowStockCount = 0 }) {
  const location = useLocation();
  const { logout } = useAuth();
  const currentTab = new URLSearchParams(location.search).get("tab") || "dashboard";

  return (
    <div className="w-64 shrink-0">
      <div className="glass rounded-2xl p-4 h-full flex flex-col gap-2">
        <div className="px-3 py-4 mb-2">
          <h2 className="text-sm font-semibold text-gradient-merchant">Merchant Panel</h2>
          <p className="text-xs text-gray-500 mt-1">Manage your products</p>
        </div>

        {links.map((link) => {
          const isActive = link.label.toLowerCase() === "dashboard"
            ? currentTab === "dashboard"
            : currentTab === link.label.toLowerCase();
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-gradient-to-r from-brand-600/20 to-accent-magenta/20 text-white border border-brand-500/20"
                  : "text-gray-400 hover:text-white hover:bg-gray-800/50"
              }`}
            >
              <link.icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}

        <Link
          to="/merchant/dashboard?tab=lowstock"
          className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
            currentTab === "lowstock"
              ? "bg-gradient-to-r from-accent-amber/20 to-accent-coral/20 text-accent-amber border border-accent-amber/20"
              : "text-gray-400 hover:text-white hover:bg-gray-800/50"
          }`}
        >
          <div className="relative">
            <HiExclamationTriangle className="w-5 h-5" />
            {lowStockCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-amber/60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-amber" />
              </span>
            )}
          </div>
          <span className="flex-1">Low Stock</span>
          {lowStockCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-accent-amber/20 text-accent-amber border border-accent-amber/30">
              {lowStockCount}
            </span>
          )}
        </Link>

        <div className="mt-auto pt-4 border-t border-gray-800/50">
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-accent-coral hover:bg-red-500/10 transition-all"
          >
            <HiArrowRightOnRectangle className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
