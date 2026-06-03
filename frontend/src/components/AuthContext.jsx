import axios from "axios";
import axiosClient from "@/utils/axiosClient";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    axiosClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    axiosClient
      .get("profile")
      .then((response) => {
        setUser(response.data.user);
      })
      .catch(() => {
        setUser(null);
        localStorage.removeItem("token");
        delete axiosClient.defaults.headers.common["Authorization"];
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const register = async (userDaTa) => {
    try {
      const response = await axiosClient.post("register", userDaTa);
      setUser(response.data.user);
      setToken(response.data.token);
      axiosClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;
      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "isAdmin",
        response.data.user.role === "admin" ? "true" : "false"
      );

      navigate("/login");
    } catch (error) {
      alert(error.message || "Registration failed");
    }
  };

  const login = async (userDaTa) => {
    try {
      const response = await axiosClient.post("login", userDaTa, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });
      setUser(response.data.user);
      setToken(response.data.token);
      axiosClient.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${response.data.token}`;
      localStorage.setItem("token", response.data.token);
      localStorage.setItem(
        "isAdmin",
        response.data.user.role === "admin" ? "true" : "false"
      );

      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  const logout = async () => {
    try {
      await axiosClient.post("logout");
    } catch (error) {
      console.error("Logout failed:", error);
    }
    setUser(null);
    setToken(null);
    delete axiosClient.defaults.headers.common["Authorization"];
    localStorage.removeItem("isAdmin");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        isAdmin: token && localStorage.getItem("isAdmin") === "true",
        token,
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

export { AuthProvider, useAuth };
