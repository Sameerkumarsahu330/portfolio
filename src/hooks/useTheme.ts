import { useState, useEffect } from "react";

export type Theme = "light" | "dark" | "system";
const STORAGE_KEY = "theme-preference";

export default function useTheme(): [Theme, (t: Theme) => void] {
    const [theme, setTheme] = useState<Theme>(() => {
        try {
            return (localStorage.getItem(STORAGE_KEY) as Theme) ?? "system";
        } catch {
            return "system";
        }
    });

    useEffect(() => {
        const root = document.documentElement;

        const applyTheme = (currentTheme: Theme) => {
            root.classList.remove("dark");
            if (currentTheme === "dark") {
                root.classList.add("dark");
            } else if (currentTheme === "system") {
                const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                if (prefersDark) {
                    root.classList.add("dark");
                }
            }
        };

        applyTheme(theme);
        localStorage.setItem(STORAGE_KEY, theme);

        // ... rest of code
    }, [theme]);

    return [theme, setTheme];
}