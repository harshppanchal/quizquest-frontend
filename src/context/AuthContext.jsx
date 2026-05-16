import { createContext, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const jwtToken = localStorage.getItem("token");
 
      if (jwtToken) {
        const decoded = jwtDecode(jwtToken);
        setToken(jwtToken);
        const role = extractRole(decoded);
        setUser({username: decoded.sub,role,});
      }
    } catch (err) {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handler = () => {
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    };

    window.addEventListener("unauthorized", handler);
    return () => window.removeEventListener("unauthorized", handler);
  }, []);

  const login = (jwtToken) => {
    try {
      const decoded = jwtDecode(jwtToken);

      localStorage.setItem("token", jwtToken);
      setToken(jwtToken);
      const role = extractRole(decoded);
      setUser({username: decoded.sub,role,});
    } catch (err) {
      console.error("Invalid token");
    }
  };

const logout = () => {
  localStorage.removeItem("token");
  delete api.defaults.headers.common["Authorization"];
  setToken(null);
  setUser(null);
};

  const extractRole = (decoded) => {
  if (decoded.role) return decoded.role;
  if (Array.isArray(decoded.roles)) return decoded.roles[0];
  if (Array.isArray(decoded.authorities)) return decoded.authorities[0];
  if (typeof decoded.scope === "string") return decoded.scope;
  return null;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        role: user?.role,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);