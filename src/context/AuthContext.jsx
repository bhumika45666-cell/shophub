import { createContext, useContext, useState, useEffect, useCallback } from "react";
import db from "../db/database.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("shophub_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (username, password) => {
    const existing = await db.users.where({ username }).first();
    if (!existing || existing.password !== password) {
      throw new Error("Invalid username or password");
    }
    const userData = { id: existing.id, username: existing.username, email: existing.email, role: existing.role, shopId: existing.shopId };
    setUser(userData);
    sessionStorage.setItem("shophub_user", JSON.stringify(userData));
    return userData;
  }, []);

  const signup = useCallback(async ({ username, email, password }) => {
    const existingUser = await db.users.where({ username }).first();
    if (existingUser) {
      throw new Error("Username already exists");
    }
    const existingEmail = await db.users.where({ email }).first();
    if (existingEmail) {
      throw new Error("Email already registered");
    }
    const id = await db.users.add({ username, email, password, role: "merchant", shopId: null });
    const userData = { id, username, email, role: "merchant", shopId: null };
    setUser(userData);
    sessionStorage.setItem("shophub_user", JSON.stringify(userData));
    return userData;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem("shophub_user");
  }, []);

  const updateShopId = useCallback((shopId) => {
    setUser((prev) => {
      const updated = { ...prev, shopId };
      sessionStorage.setItem("shophub_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, updateShopId }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
