import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import { Briefcase, FileText, Sparkles, Route } from 'lucide-react';
import { useDashboardQuery } from '@/api/appApi';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';

export const DashboardPage = () => {
  const { data, isLoading } = useDashboardQuery();
  if (isLoading) return <div className="grid gap-4 md:grid-cols-4"><Skeleton className="h-28" /><Skeleton className="h-28" /><Skeleton className="h-28" /><Skeleton className="h-28" /></div>;
  const stats = [
    ['Resumes', data?.stats.resumes ?? 0, FileText],
    ['Applications', data?.stats.applications ?? 0, Briefcase],
    ['AI Generations', data?.stats.aiGenerations ?? 0, Sparkles],
    ['Roadmaps', data?.stats.roadmaps ?? 0, Route]
  ] as const;
  return (
    <div className="space-y-6">
      <div><h1 className="font-heading text-3xl font-bold">Command center</h1><p className="mt-1 text-midnight-muted">Track the signals that move your career search forward.</p></div>
      <div className="grid gap-4 md:grid-cols-4">{stats.map(([label, value, Icon]) => <Card key={label}><Icon className="mb-3 h-5 w-5 text-midnight-primary" /><p className="text-sm text-midnight-muted">{label}</p><p className="mt-1 font-heading text-3xl font-bold">{value}</p></Card>)}</div>
      <div className="grid gap-4 lg:grid-cols-[1fr_.7fr]">
        <Card><h2 className="font-heading font-semibold">Weekly AI activity</h2><div className="mt-4 h-72"><ResponsiveContainer><AreaChart data={data?.weeklyActivity ?? []}><XAxis dataKey="day" stroke="rgb(var(--color-muted))" tickLine={false} axisLine={false} /><Tooltip contentStyle={{ background: 'rgb(var(--color-elevated))', border: '1px solid rgb(var(--color-border) / 0.1)', borderRadius: '12px', color: 'rgb(var(--color-primary))' }} /><Area type="monotone" dataKey="value" stroke="rgb(var(--color-primary))" fill="rgb(var(--color-primary) / 0.12)" /></AreaChart></ResponsiveContainer></div></Card>
        <Card><h2 className="font-heading font-semibold">Application pipeline</h2><div className="mt-4 space-y-3">{(data?.pipeline ?? []).map((item) => <div key={item.status}><div className="mb-1 flex justify-between text-sm text-midnight-secondary"><span>{item.status}</span><span>{item.count}</span></div><div className="h-2 rounded-full bg-midnight-subtle"><div className="h-2 rounded-full bg-midnight-primary" style={{ width: `${Math.min(100, item.count * 24)}%` }} /></div></div>)}</div></Card>
      </div>
    </div>
  );
};
