import { useState, useEffect } from "react";
import { STORAGE_KEY_THEME } from "@/lib/constants";

export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  // Load theme on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_THEME);
      if (saved) {
        const dark = saved === "dark";
        setIsDark(dark);
        document.documentElement.classList.toggle("dark", dark);
      } else {
        // Use system preference as default
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setIsDark(prefersDark);
        document.documentElement.classList.toggle("dark", prefersDark);
      }
    } catch {}
  }, []);

  function toggleTheme() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, next ? "dark" : "light");
    } catch {}
  }

  return { isDark, toggleTheme };
}