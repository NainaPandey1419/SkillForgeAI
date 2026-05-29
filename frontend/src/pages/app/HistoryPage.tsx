import { Clock3 } from 'lucide-react';
import { useHistoryQuery } from '@/api/appApi';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';

const labels: Record<string, string> = {
  RESUME_ANALYSIS: 'Resume analysis',
  COVER_LETTER: 'Cover letter',
  LINKEDIN_SUMMARY: 'LinkedIn summary',
  INTERVIEW: 'Interview practice',
  CHAT: 'Career chat',
  SKILL_GAP: 'Skill gap',
  ROADMAP: 'Roadmap'
};

export const HistoryPage = () => {
  const { data = [], isLoading } = useHistoryQuery();

  if (isLoading) {
    return <div className="space-y-4"><Skeleton className="h-28" /><Skeleton className="h-28" /><Skeleton className="h-28" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">AI History</h1>
        <p className="mt-1 text-midnight-muted">Every generation is saved so useful career work does not disappear.</p>
      </div>

      {data.length === 0 ? (
        <EmptyState icon={<Clock3 />} title="No AI history yet" description="Generated resumes, chats, roadmaps, and interview sets will appear here." />
      ) : (
        <div className="space-y-4">
          {data.map((item) => (
            <Card key={item.id}>
              <div className="flex flex-col justify-between gap-2 md:flex-row">
                <div>
                  <p className="font-heading font-semibold">{labels[item.type] ?? item.type}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-midnight-muted">{item.prompt}</p>
                </div>
                <p className="text-sm text-midnight-muted">{new Date(item.createdAt).toLocaleString()}</p>
              </div>
              <pre className="mt-4 max-h-56 overflow-auto whitespace-pre-wrap rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4 text-xs leading-6 text-midnight-secondary">
                {JSON.stringify(item.response, null, 2)}
              </pre>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
