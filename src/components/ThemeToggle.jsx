import { useThemeStore } from "../store/useThemeStore";

export default function ThemeToggle() {
  const toggleTheme = useThemeStore((state) => state.toggleTheme);
  return <button onClick={toggleTheme}>🌙 / ☀️</button>;
}
