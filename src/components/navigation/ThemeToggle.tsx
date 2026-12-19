import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[var(--border-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--gold)] hover:bg-[var(--surface)] transition-colors duration-150 cursor-pointer ${className}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-[var(--gold-bright)]" aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5 text-[var(--ink)]" aria-hidden="true" />
      )}
    </button>
  );
}
