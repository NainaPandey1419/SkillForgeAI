import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useCreateJobMutation, useJobsQuery, useUpdateJobMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export const JobTrackerPage = () => {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ company: '', role: '', location: '', source: '', notes: '' });
  const { data } = useJobsQuery({ search, status: status || undefined });
  const [createJob, createState] = useCreateJobMutation();
  const [updateJob] = useUpdateJobMutation();
  const submit = async () => {
    if (!form.company || !form.role) return;
    await createJob({ ...form, status: 'SAVED' });
    setForm({ company: '', role: '', location: '', source: '', notes: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row">
        <div>
          <h1 className="font-heading text-3xl font-bold">Job tracker</h1>
          <p className="text-midnight-muted">Search, filter, and keep every follow-up visible.</p>
        </div>
        <div className="rounded-2xl border border-midnight-border/10 bg-midnight-surface px-4 py-3 text-sm text-midnight-muted">
          {data?.total ?? 0} active applications
        </div>
      </div>

      <Card className="space-y-4">
        <div className="grid gap-3 md:grid-cols-2">
          <Input placeholder="Company" value={form.company} onChange={(event) => setForm({ ...form, company: event.target.value })} />
          <Input placeholder="Role" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} />
          <Input placeholder="Location" value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
          <Input placeholder="Source" value={form.source} onChange={(event) => setForm({ ...form, source: event.target.value })} />
        </div>
        <Textarea className="min-h-24" placeholder="Notes, recruiter name, follow-up plan..." value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} />
        <Button loading={createState.isLoading} onClick={submit}><Plus className="h-4 w-4" /> Add application</Button>
      </Card>

      <div className="grid gap-3 md:grid-cols-[1fr_220px]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-midnight-muted" />
          <Input className="pl-9" placeholder="Search company, role, notes..." value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
        <select className="h-11 rounded-xl border border-midnight-border/10 bg-midnight-elevated px-3 text-sm text-midnight-primary outline-none focus:border-midnight-border/30 focus:ring-2 focus:ring-midnight-border/10" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">All statuses</option>
          {['SAVED', 'APPLIED', 'INTERVIEWING', 'OFFER', 'REJECTED', 'ACCEPTED'].map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data?.items.map((job) => (
          <Card key={job.id}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-heading font-semibold">{job.role}</h2>
                <p className="text-sm text-midnight-muted">{job.company}</p>
              </div>
              <select className="rounded-xl border border-midnight-border/10 bg-midnight-elevated p-2 text-xs text-midnight-secondary" value={job.status} onChange={(event) => updateJob({ id: job.id, data: { status: event.target.value as never } })}>
                {['SAVED', 'APPLIED', 'INTERVIEWING', 'OFFER', 'REJECTED', 'ACCEPTED'].map((item) => <option key={item}>{item}</option>)}
              </select>
            </div>
            <p className="mt-4 text-sm text-midnight-muted">{job.source ?? 'Manual'} - {job.location ?? 'Remote-ready'}</p>
            {job.notes && <p className="mt-3 rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-3 text-sm leading-6 text-midnight-secondary">{job.notes}</p>}
          </Card>
        ))}
      </div>
    </div>
  );
};
