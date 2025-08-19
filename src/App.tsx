import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import { Toaster } from "react-hot-toast";
import { useThemeStore } from "./store/themeStore";
import { getToastOptions } from "./config/toast";

function App() {
  const { theme } = useThemeStore();

  // Update CSS variables when theme changes
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.style.setProperty("--background", "#1f2937");
      root.style.setProperty("--foreground", "#f9fafb");
    } else {
      root.style.setProperty("--background", "#ffffff");
      root.style.setProperty("--foreground", "#111827");
    }
  }, [theme]);

  return (
    <div
      className={`min-h-screen ${theme === "dark" ? "dark bg-gray-900" : "bg-gray-50"}`}
    >
      <AppRoutes />
      <Toaster position="top-right" reverseOrder={false} toastOptions={getToastOptions()} />
    </div>
  );
}

export default App;
