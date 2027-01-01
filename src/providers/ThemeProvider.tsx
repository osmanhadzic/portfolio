import { useState, useEffect, useMemo } from "react";
import { ThemeContext } from "../contexts";

// Storage can be blocked by the browser; the theme then just isn't remembered.
const readStoredTheme = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

const storeTheme = (theme: string) => {
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // ignore
  }
};

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [darkTheme, setDarkTheme] = useState<boolean>(false);

  const toggleTheme = () => {
    setDarkTheme((curr) => !curr);
  };

  const currentTheme = useMemo(() => readStoredTheme(), []);

  useEffect(() => {
    if (!currentTheme) {
      if (
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
      ) {
        setDarkTheme(true);
      }
    } else {
      setDarkTheme(currentTheme === "dark");
    }
  }, [currentTheme]);

  useEffect(() => {
    storeTheme(darkTheme ? "dark" : "light");
    document.body.className = darkTheme ? "dark" : "light";
  }, [darkTheme]);

  return (
    <ThemeContext.Provider value={{ darkTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
