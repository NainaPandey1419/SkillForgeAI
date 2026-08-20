import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Briefcase, FileText, LineChart, Map, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const features = [
  ['Resume review', 'Upload a resume, check the ATS score, and keep the latest version ready for applications.', FileText],
  ['Career chat', 'Ask focused questions about interview prep, job descriptions, and next steps in your search.', Bot],
  ['Job tracker', 'Save roles, update statuses, add notes, and see where each application stands.', Briefcase],
  ['Skill gaps', 'Compare your current skills with a target role and see what to improve first.', LineChart],
  ['Roadmaps', 'Turn a career goal into weekly topics, practice projects, and learning resources.', Map],
  ['Account safety', 'Use secure sign-in, refresh sessions, password updates, and profile controls.', ShieldCheck]
] as const;

export const LandingPage = () => (
  <main>
    <section className="relative overflow-hidden border-b border-midnight-border/10 bg-midnight-bg">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1fr_.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-midnight-muted">AI Career Copilot</p>
          <h1 className="max-w-4xl font-heading text-5xl font-bold leading-tight tracking-normal md:text-7xl">SkillForge AI</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-midnight-secondary">A practical workspace for resume review, interview prep, job tracking, and career planning.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button><Link to="/register">Start free</Link></Button>
            <Button variant="secondary"><Link to="/pricing">View pricing</Link></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-midnight-border/10 bg-midnight-surface p-4">
          <div className="rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-6">
            <div className="mb-5 flex items-center justify-between"><span className="text-sm text-midnight-muted">ATS Score</span><span className="font-heading text-3xl font-bold text-midnight-primary">92%</span></div>
            <div className="space-y-3">
              {['Impact', 'Keyword fit', 'Leadership', 'Project clarity'].map((item, index) => (
                <div key={item}>
                  <div className="mb-1 flex justify-between text-xs text-midnight-secondary"><span>{item}</span><span>{86 + index * 3}%</span></div>
                  <div className="h-2 rounded-full bg-midnight-subtle"><div className="h-2 rounded-full bg-midnight-primary" style={{ width: `${86 + index * 3}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <h2 className="font-heading text-3xl font-bold">What the dashboard helps you do</h2>
        <p className="mt-4 leading-7 text-midnight-secondary">
          SkillForge keeps the main parts of a job search in one place. You can improve your resume, track applications, prepare for interviews, and plan the skills you want to build next.
        </p>
        <p className="mt-3 leading-7 text-midnight-secondary">
          The dashboard stays simple: quick numbers at the top, recent activity nearby, and clear sections for resumes, jobs, AI tools, and profile settings.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {features.map(([title, description, Icon]) => (
          <Card key={title}><Icon className="mb-4 h-6 w-6 text-midnight-primary" /><h3 className="font-heading font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-midnight-muted">{description}</p></Card>
        ))}
      </div>
    </section>

    <section className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h2 className="font-heading text-3xl font-bold">Ready to organize your job search?</h2>
      <p className="mt-3 text-midnight-muted">Create your workspace and start with your resume or profile.</p>
      <Button className="mt-6"><Link to="/register">Start free</Link></Button>
    </section>
    <footer className="border-t border-midnight-border/10 py-8 text-center text-sm text-midnight-muted">SkillForge AI &copy; 2026</footer>
  </main>
);
