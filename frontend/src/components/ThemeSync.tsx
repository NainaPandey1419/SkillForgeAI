import { useEffect } from 'react';
import { useAppSelector } from '@/hooks/redux';

export const ThemeSync = () => {
  const theme = useAppSelector((state) => state.ui.theme);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  }, [theme]);
  return null;
};
