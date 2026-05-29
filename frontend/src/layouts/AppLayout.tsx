import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, Bot, Briefcase, FileText, History, LogOut, Map, MessagesSquare, Moon, Settings, User, Users } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { logout } from '@/features/auth/authSlice';
import { toggleTheme } from '@/features/ui/uiSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/redux';
import { cn } from '@/utils/cn';

const nav = [
  ['Dashboard', '/app/dashboard', BarChart3],
  ['Resume', '/app/resume-analyzer', FileText],
  ['AI Chat', '/app/chat', Bot],
  ['AI Writer', '/app/ai-writer', MessagesSquare],
  ['Interview', '/app/interview', Users],
  ['Jobs', '/app/jobs', Briefcase],
  ['Roadmap', '/app/roadmap', Map],
  ['History', '/app/history', History],
  ['Profile', '/app/profile', User],
  ['Settings', '/app/settings', Settings]
] as const;

export const AppLayout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);
  return (
    <div className="page-shell">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-midnight-border/10 bg-midnight-surface p-4 lg:block">
        <Link to="/app/dashboard" className="mb-8 flex items-center gap-2 font-heading text-lg font-bold"><Bot className="h-5 w-5 text-midnight-primary" /> SkillForge</Link>
        <nav className="space-y-1">
          {nav.map(([label, to, Icon]) => (
            <NavLink key={to} to={to} className={({ isActive }) => cn('flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-midnight-muted hover:bg-midnight-elevated hover:text-midnight-primary', isActive && 'bg-midnight-elevated text-midnight-primary')}>
              <Icon className="h-4 w-4" /> {label}
            </NavLink>
          ))}
          {user?.role === 'ADMIN' && <NavLink to="/admin/analytics" className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-midnight-muted hover:bg-midnight-elevated hover:text-midnight-primary"><Users className="h-4 w-4" /> Admin</NavLink>}
        </nav>
      </aside>
      <main className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-midnight-border/10 bg-midnight-bg/90 px-4 backdrop-blur">
          <p className="text-sm font-medium text-midnight-secondary">Welcome back, {user?.name ?? 'candidate'}</p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => dispatch(toggleTheme())} aria-label="Toggle theme"><Moon className="h-4 w-4" /></Button>
            <Button variant="secondary" onClick={() => { dispatch(logout()); navigate('/login'); }}><LogOut className="h-4 w-4" /> Logout</Button>
          </div>
        </header>
        <div className="mx-auto max-w-7xl p-4 md:p-8"><Outlet /></div>
      </main>
    </div>
  );
};
