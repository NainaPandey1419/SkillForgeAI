import { useState } from 'react';
import type { ReactNode } from 'react';
import { BookOpen, Layers, Target } from 'lucide-react';
import { useRoadmapMutation, useSkillGapMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import type { RoadmapResult } from '@/types';

export const RoadmapPage = () => {
  const [targetRole, setTargetRole] = useState('');
  const [skills, setSkills] = useState('');
  const [roadmap, roadmapState] = useRoadmapMutation();
  const [skillGap, skillState] = useSkillGapMutation();
  const [result, setResult] = useState<RoadmapResult | null>(null);
  const skillArray = skills.split(',').map((s) => s.trim()).filter(Boolean);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Roadmap generator</h1>
        <p className="mt-1 text-midnight-muted">Turn a target role into priorities, practice projects, and a learning plan.</p>
      </div>

      <Card className="grid gap-4 lg:grid-cols-[1fr_1fr_auto_auto]">
        <Input value={targetRole} onChange={(event) => setTargetRole(event.target.value)} placeholder="Target role" />
        <Input value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="Current skills, comma separated" />
        <Button disabled={!targetRole.trim() || skillArray.length === 0} loading={roadmapState.isLoading} onClick={async () => setResult(await roadmap({ targetRole, currentSkills: skillArray }).unwrap())}>
          Generate roadmap
        </Button>
        <Button disabled={!targetRole.trim() || skillArray.length === 0} variant="secondary" loading={skillState.isLoading} onClick={async () => setResult(await skillGap({ targetRole, resumeSkills: skillArray }).unwrap())}>
          Detect gaps
        </Button>
      </Card>

      {result && (
        <div className="grid gap-4 lg:grid-cols-3">
          <ResultCard icon={<Target className="h-5 w-5" />} title="Priority skills" items={result.priorityOrder ?? result.missingSkills ?? []} />
          <ResultCard icon={<Layers className="h-5 w-5" />} title="Projects" items={result.projects ?? result.recommendations ?? []} />
          <ResultCard icon={<BookOpen className="h-5 w-5" />} title={`Timeline ${result.timeline ? `- ${result.timeline}` : ''}`} items={result.topics ?? result.resources ?? []} />
        </div>
      )}
    </div>
  );
};

const ResultCard = ({ icon, title, items }: { icon: ReactNode; title: string; items: string[] }) => (
  <Card>
    <div className="mb-4 flex items-center gap-2 text-midnight-primary">
      {icon}
      <h2 className="font-heading font-semibold">{title}</h2>
    </div>
    <div className="space-y-3">
      {items.length ? items.map((item, index) => (
        <div key={`${item}-${index}`} className="rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-3 text-sm leading-6 text-midnight-secondary">
          {item}
        </div>
      )) : <p className="text-sm text-midnight-muted">Generate a plan to fill this section.</p>}
    </div>
  </Card>
);
