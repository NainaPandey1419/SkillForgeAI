import { useState } from 'react';
import { Brain, ClipboardList } from 'lucide-react';
import { useInterviewMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import type { InterviewQuestion, InterviewSet } from '@/types';

const groups: { key: keyof InterviewSet; label: string }[] = [
  { key: 'technical', label: 'Technical' },
  { key: 'behavioral', label: 'Behavioral' },
  { key: 'hr', label: 'HR' }
];

export const InterviewPage = () => {
  const [role, setRole] = useState('');
  const [difficulty, setDifficulty] = useState('senior');
  const [result, setResult] = useState<InterviewSet | null>(null);
  const [generate, state] = useInterviewMutation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">Interview Practice</h1>
        <p className="mt-1 text-midnight-muted">Generate focused technical, behavioral, and HR interview drills.</p>
      </div>

      <Card className="grid gap-4 md:grid-cols-[1fr_220px_auto]">
        <Input value={role} onChange={(event) => setRole(event.target.value)} placeholder="Target role" />
        <select
          className="h-11 rounded-xl border border-midnight-border/10 bg-midnight-elevated px-3 text-sm text-midnight-primary outline-none focus:border-midnight-border/30 focus:ring-2 focus:ring-midnight-border/10"
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="junior">Junior</option>
          <option value="mid">Mid-level</option>
          <option value="senior">Senior</option>
          <option value="staff">Staff</option>
        </select>
        <Button disabled={!role.trim()} loading={state.isLoading} onClick={async () => setResult(await generate({ role, difficulty }).unwrap())}>
          <Brain className="h-4 w-4" /> Generate
        </Button>
      </Card>

      {!result ? (
        <Card className="flex min-h-64 flex-col items-center justify-center text-center">
          <ClipboardList className="mb-3 h-8 w-8 text-midnight-primary" />
          <h2 className="font-heading text-lg font-semibold">No session generated yet</h2>
          <p className="mt-2 max-w-lg text-sm text-midnight-muted">Choose a role and difficulty to create a realistic interview set with evaluation signals.</p>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-3">
          {groups.map(({ key, label }) => (
            <Card key={key}>
              <h2 className="font-heading text-lg font-semibold">{label}</h2>
              <div className="mt-4 space-y-4">
                {(result[key] ?? []).map((question: InterviewQuestion, index) => (
                  <div key={`${question.question}-${index}`} className="rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4">
                    <p className="text-sm font-semibold text-midnight-primary">{question.question}</p>
                    {question.idealSignals?.length ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {question.idealSignals.map((signal) => (
                          <span key={signal} className="rounded-full border border-midnight-border/10 px-2 py-1 text-xs text-midnight-muted">
                            {signal}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
