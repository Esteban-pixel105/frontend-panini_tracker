import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const usuarioGuardado = localStorage.getItem("usuario");

    if (!token) {
      setUser(null);
      return;
    }

    try {
      if (usuarioGuardado) {
        setUser(JSON.parse(usuarioGuardado));
        return;
      }

      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      setUser(null);
    }
  }, []);

  const login = (token, usuario = null) => {
    localStorage.setItem("token", token);

    if (usuario) {
      localStorage.setItem("usuario", JSON.stringify(usuario));
      setUser(usuario);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      setUser(null);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUser(null);
  };

  const isAuthenticated = Boolean(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}