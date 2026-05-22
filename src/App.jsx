import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./context/AuthContext.jsx";
import AuthGuard from "./components/auth/AuthGuard.jsx";
import ErrorBoundary from "./components/ui/ErrorBoundary.jsx";
import Navbar from "./components/layout/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import MerchantLogin from "./pages/MerchantLogin.jsx";
import MerchantDashboard from "./pages/MerchantDashboard.jsx";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AuthGuard><HomePage /></AuthGuard>} />
        <Route path="/merchant/login" element={<AuthGuard><MerchantLogin /></AuthGuard>} />
        <Route path="/merchant/dashboard" element={<AuthGuard><MerchantDashboard /></AuthGuard>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <div className="min-h-screen bg-gray-950 text-gray-100 font-body">
            <Navbar />
            <AnimatedRoutes />
          </div>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
