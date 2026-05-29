import { Link, Outlet } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const PublicLayout = () => (
  <div className="page-shell">
    <header className="sticky top-0 z-30 border-b border-midnight-border/10 bg-midnight-bg/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-heading font-bold"><Sparkles className="h-5 w-5 text-midnight-primary" /> SkillForge AI</Link>
        <nav className="hidden items-center gap-6 text-sm text-midnight-muted md:flex">
          <Link to="/pricing">Pricing</Link>
          <Link to="/about">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost"><Link to="/login">Login</Link></Button>
          <Button><Link to="/register">Start free</Link></Button>
        </div>
      </div>
    </header>
    <Outlet />
  </div>
);
