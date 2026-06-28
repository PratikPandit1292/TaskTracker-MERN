import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const API = import.meta.env.VITE_API_URL || "/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("tasktracker_user");
    return stored ? JSON.parse(stored) : null;
  });

  const [loading, setLoading] = useState(false);

  const register = async (name, email, password) => {
    setLoading(true);

    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setLoading(false);
      throw new Error(data.message);
    }

    localStorage.setItem("tasktracker_user", JSON.stringify(data));

    setUser(data);

    setLoading(false);
  };

  const login = async (email, password) => {
    setLoading(true);

    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setLoading(false);
      throw new Error(data.message);
    }

    localStorage.setItem("tasktracker_user", JSON.stringify(data));

    setUser(data);

    setLoading(false);
  };

  const logout = () => {
    localStorage.removeItem("tasktracker_user");
    setUser(null);
  };

  useEffect(() => {
    const stored = localStorage.getItem("tasktracker_user");

    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}