import { useState } from 'react';
import { Copy, FileText, Linkedin } from 'lucide-react';
import { useCoverLetterMutation, useLinkedinSummaryMutation } from '@/api/appApi';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { pushToast } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';

export const AiWriterPage = () => {
  const dispatch = useAppDispatch();
  const [resumeText, setResumeText] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [output, setOutput] = useState('');
  const [coverLetter, coverState] = useCoverLetterMutation();
  const [linkedinSummary, linkedinState] = useLinkedinSummaryMutation();

  const copyOutput = async () => {
    await navigator.clipboard.writeText(output);
    dispatch(pushToast({ title: 'Copied', description: 'Generated text copied to clipboard.' }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold">AI Writer</h1>
        <p className="mt-1 text-midnight-muted">Generate polished career assets from one focused resume context.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-sm font-semibold text-midnight-primary">Resume context</p>
            <p className="mt-1 text-sm text-midnight-muted">Use bullets, metrics, tools, and the role you want.</p>
          </div>
          <Textarea className="min-h-56" value={resumeText} onChange={(event) => setResumeText(event.target.value)} />
          <div className="grid gap-3 md:grid-cols-2">
            <Input value={role} onChange={(event) => setRole(event.target.value)} placeholder="Target role" />
            <Input value={company} onChange={(event) => setCompany(event.target.value)} placeholder="Company" />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              disabled={!resumeText.trim() || !role.trim() || !company.trim()}
              loading={coverState.isLoading}
              onClick={async () => setOutput((await coverLetter({ resumeText, role, company }).unwrap()).content)}
            >
              <FileText className="h-4 w-4" /> Cover letter
            </Button>
            <Button
              variant="secondary"
              disabled={!resumeText.trim()}
              loading={linkedinState.isLoading}
              onClick={async () => setOutput((await linkedinSummary({ resumeText }).unwrap()).content)}
            >
              <Linkedin className="h-4 w-4" /> LinkedIn summary
            </Button>
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-heading text-xl font-semibold">Generated draft</h2>
              <p className="text-sm text-midnight-muted">Editable, copy-ready, and saved to AI history.</p>
            </div>
            <Button variant="secondary" disabled={!output} onClick={copyOutput}>
              <Copy className="h-4 w-4" /> Copy
            </Button>
          </div>
          <Textarea
            className="min-h-[420px] leading-7"
            value={output}
            onChange={(event) => setOutput(event.target.value)}
            placeholder="Your generated cover letter or LinkedIn summary will appear here."
          />
        </Card>
      </div>
    </div>
  );
};
