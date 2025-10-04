import useTheme, { type Theme } from "../hooks/useTheme";
import { Sun, Moon, Monitor } from "lucide-react";

const icons = {
  light: <Sun className="w-5 h-5"/>,
  dark: <Moon className="w-5 h-5"/>,
  system: <Monitor className="w-5 h-5"/>,
};

export default function ThemeToggle() {
  const [theme, setTheme] = useTheme();

  const cycle = () => {
    const order: Theme[] = ["system", "dark", "light"];
    const idx = order.indexOf(theme);
    const next = order[(idx + 1) % order.length];
    setTheme(next);
  };

  return (
    <button
      onClick={cycle}
      aria-label={`Theme (${theme}). Click to change.`}
      title={`Theme: ${theme} - Click to change`}
      className="p-1 rounded-xs hover:outline-2 focus:outline-2 outline-gray-600 cursor-pointer"
    >
      <span className="text-lg leading-none">{icons[theme]}</span>
    </button>
  );
}
