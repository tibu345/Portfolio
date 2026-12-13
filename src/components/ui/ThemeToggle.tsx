import { Moon, Sun } from 'lucide-react';
import { setTheme, useTheme } from '@/lib/theme';
import { Button } from './Button';

/** Switches between light and dark. The icon shows the theme you would switch to. */
export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <Button variant="icon" size="icon" className={className} onClick={() => setTheme(next)} aria-label={`Switch to ${next} theme`}>
      {next === 'light' ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
    </Button>
  );
}
