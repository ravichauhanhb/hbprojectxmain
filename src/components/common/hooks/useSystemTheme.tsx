/* eslint-disable react-hooks/exhaustive-deps */
import { useLayoutEffect, useMemo } from "react";
import { useThemeStore, getSystemTheme } from "../../../store/themeStore";

const useSystemTheme = () => {
  const { theme, setTheme } = useThemeStore();
  const themeBgColor = useMemo(() => {
    return theme === "dark" ? "bg-gray-800" : "bg-white";
  }, [theme]);
  const themeTextColor = useMemo(() => {
    return theme === "dark" ? "text-white" : "text-gray-900";
  }, [theme]);

  useLayoutEffect(() => {
    if (typeof theme === "string" && theme.trim() !== "") {
      const systemTheme = getSystemTheme();
      setTheme(systemTheme);
    }
  }, []);

  return { theme, themeBgColor, themeTextColor };
};

export default useSystemTheme;
