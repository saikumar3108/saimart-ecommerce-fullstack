import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";
import { AUTH_STORAGE_KEY } from "../constants/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    try {
      const storedAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      if (storedAuth) {
        const parsedAuth = JSON.parse(storedAuth);
        setUser(parsedAuth.user || null);
        setToken(parsedAuth.token || null);
      }
    } catch (err) {
      console.error("Error loading saved user", err);
    } finally {
      setIsAuthLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);
      setToken(null);
      localStorage.removeItem(AUTH_STORAGE_KEY);
    };

    window.addEventListener("saimart:unauthorized", handleUnauthorized);
    return () => {
      window.removeEventListener("saimart:unauthorized", handleUnauthorized);
    };
  }, []);

  const persistAuth = (authData) => {
    setUser(authData.user);
    setToken(authData.token);
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));
  };

  const register = async (payload) => {
    const res = await API.post("/auth/register", payload);
    persistAuth(res.data);
    return res.data;
  };

  const login = async (payload) => {
    const res = await API.post("/auth/login", payload);
    persistAuth(res.data);
    return res.data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn: Boolean(user && token),
        isAdmin: user?.role === "ADMIN",
        isAuthLoading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
