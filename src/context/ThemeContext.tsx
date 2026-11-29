import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  isHalloween: boolean;
  isNatural: boolean;
  isChristmas: boolean;
  isRain: boolean;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kejzhin_portfolio_theme') as Theme | null;
      if (saved && (saved === 'dark' || saved === 'light')) {
        return saved;
      }
    }
    return 'light'; // Default to light mode as requested
  });

  useEffect(() => {
    const root = document.documentElement;
    // Remove all old seasonal and theme classes
    root.classList.remove('light', 'dark', 'theme-halloween', 'theme-christmas', 'theme-natural');

    if (theme === 'light') {
      root.classList.add('light');
      root.style.colorScheme = 'light';
    } else {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    }
    localStorage.setItem('kejzhin_portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  const isDark = theme === 'dark';
  const isHalloween = false;
  const isNatural = false;
  const isChristmas = false;
  const isRain = false;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark,
        isHalloween,
        isNatural,
        isChristmas,
        isRain,
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
