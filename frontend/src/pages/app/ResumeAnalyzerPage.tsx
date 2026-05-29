import { useState } from 'react';
import { UploadCloud, FileText } from 'lucide-react';
import { Pie, PieChart, ResponsiveContainer, Cell } from 'recharts';
import { useAnalyzeResumeMutation, useResumesQuery, useUploadResumeMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';

export const ResumeAnalyzerPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const { data: resumes = [] } = useResumesQuery();
  const [upload, uploadState] = useUploadResumeMutation();
  const [analyze, analyzeState] = useAnalyzeResumeMutation();
  const latest = resumes[0];
  const latestAnalysis = latest?.analyses?.[0];
  return (
    <div className="space-y-6">
      <div><h1 className="font-heading text-3xl font-bold">Resume ATS Analyzer</h1><p className="mt-1 text-midnight-muted">Upload a PDF and get recruiter-grade feedback.</p></div>
      <Card>
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-midnight-border/20 bg-midnight-elevated p-8 text-center transition hover:border-midnight-border/30">
          <UploadCloud className="mb-3 h-8 w-8 text-midnight-primary" />
          <span className="font-semibold">{file?.name ?? 'Drop or choose a PDF resume'}</span>
          <input className="sr-only" type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
        </label>
        <div className="mt-4 flex gap-3"><Button disabled={!file} loading={uploadState.isLoading} onClick={() => file && upload(file)}>Upload</Button>{latest && <Button variant="secondary" loading={analyzeState.isLoading} onClick={() => analyze(latest.id)}>Analyze latest</Button>}</div>
      </Card>
      {!latest ? <EmptyState icon={<FileText />} title="No resumes yet" description="Your analysis reports will appear here after upload." /> : <div className="grid gap-4 lg:grid-cols-[.5fr_1fr]"><Card><h2 className="font-heading font-semibold">{latest.title}</h2><div className="mt-4 h-56"><ResponsiveContainer><PieChart><Pie data={[{ name: 'score', value: latestAnalysis?.atsScore ?? 0 }, { name: 'remaining', value: 100 - (latestAnalysis?.atsScore ?? 0) }]} dataKey="value" innerRadius={60} outerRadius={85}><Cell fill="rgb(var(--color-primary))" /><Cell fill="rgb(var(--color-subtle))" /></Pie></PieChart></ResponsiveContainer></div><p className="text-center font-heading text-4xl font-bold">{latestAnalysis?.atsScore ?? '--'}%</p></Card><Card><h2 className="font-heading font-semibold">AI feedback</h2><div className="mt-4 grid gap-4 md:grid-cols-2"><Feedback title="Missing keywords" items={latestAnalysis?.missingKeywords} /><Feedback title="Weak sections" items={latestAnalysis?.weakSections} /><Feedback title="Suggestions" items={latestAnalysis?.suggestions} /><Feedback title="Improved projects" items={latestAnalysis?.improvedProjectDescriptions} /></div>{latestAnalysis?.improvedSummary && <p className="mt-5 rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4 text-sm text-midnight-secondary">{latestAnalysis.improvedSummary}</p>}</Card></div>}
    </div>
  );
};

const Feedback = ({ title, items = [] }: { title: string; items?: string[] }) => <div><h3 className="text-sm font-semibold text-midnight-primary">{title}</h3><ul className="mt-2 space-y-1 text-sm text-midnight-muted">{items.map((item) => <li key={item}>• {item}</li>)}</ul></div>;
