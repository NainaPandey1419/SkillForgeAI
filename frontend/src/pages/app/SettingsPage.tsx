import { Moon } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { toggleTheme } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';

export const SettingsPage = () => {
  const dispatch = useAppDispatch();
  return <div className="space-y-5"><h1 className="font-heading text-3xl font-bold">Settings</h1><Card><h2 className="font-heading font-semibold">Appearance</h2><Button className="mt-4" variant="secondary" onClick={() => dispatch(toggleTheme())}><Moon className="h-4 w-4" /> Toggle dark mode</Button></Card></div>;
};
