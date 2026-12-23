import { LuMoon, LuSun } from 'react-icons/lu';
import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const Icon = isDark ? LuSun : LuMoon;

  return (
    <button type="button" className="theme-toggle" aria-pressed={isDark} onClick={toggleTheme}>
      <Icon aria-hidden="true" />
      <span className="theme-toggle-label">Dark mode</span>
    </button>
  );
}
