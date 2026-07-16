"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");

  // Read manual preference from localStorage on mount, falling back to system preference
  useEffect(() => {
    const saved = localStorage.getItem("user-theme") as Theme | null;
    if (saved && (saved === "light" || saved === "dark")) {
      setTimeout(() => {
        setTheme(saved);
        document.documentElement.classList.toggle("dark", saved === "dark");
      }, 0);
    } else {
      const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setTimeout(() => {
        setTheme(systemPrefersDark ? "dark" : "light");
        document.documentElement.classList.toggle("dark", systemPrefersDark);
      }, 0);
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    localStorage.setItem("user-theme", nextTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
