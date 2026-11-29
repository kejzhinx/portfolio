import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function ThemeSwitcher() {
  const { toggleTheme, isDark } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer select-none focus:outline-none shrink-0 ${
        isDark
          ? 'bg-white/[0.06] border border-white/[0.12] text-indigo-300 hover:text-white hover:bg-white/[0.1] hover:border-indigo-400/50 shadow-sm shadow-indigo-500/10'
          : 'bg-white border border-slate-300 text-amber-500 hover:text-amber-600 hover:bg-slate-50 shadow-sm'
      }`}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {isDark ? (
        <Moon size={16} className="text-indigo-400" />
      ) : (
        <Sun size={16} className="text-amber-500" />
      )}
    </button>
  );
}
