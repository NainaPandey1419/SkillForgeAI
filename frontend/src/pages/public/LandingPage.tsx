import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bot, Briefcase, FileText, LineChart, Map, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const features = [
  ['ATS Resume Intelligence', 'Parse resumes, score ATS fit, and rewrite weak bullets with measurable impact.', FileText],
  ['Career Chat', 'A focused AI assistant for recruiter screens, negotiation, and role targeting.', Bot],
  ['Job Pipeline', 'Track applications, interviews, offers, follow-ups, and conversion analytics.', Briefcase],
  ['Skill Gap Engine', 'Compare current skills against target roles and prioritize what matters.', LineChart],
  ['Learning Roadmaps', 'Turn a target role into weekly topics, portfolio projects, and resources.', Map],
  ['Enterprise-ready Security', 'JWT auth, RBAC, validation, rate limiting, and production config.', ShieldCheck]
] as const;

export const LandingPage = () => (
  <main>
    <section className="relative overflow-hidden border-b border-midnight-border/10 bg-midnight-bg">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-[1fr_.9fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-midnight-muted">AI Career Copilot</p>
          <h1 className="max-w-4xl font-heading text-5xl font-bold leading-tight tracking-normal md:text-7xl">SkillForge AI</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-midnight-secondary">A recruiter-grade workspace for resume analysis, interview prep, job tracking, and personalized career roadmaps powered by production AI workflows.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button><Link to="/register">Build my career system</Link></Button>
            <Button variant="secondary"><Link to="/pricing">View pricing</Link></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="rounded-2xl border border-midnight-border/10 bg-midnight-surface p-4">
          <div className="rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-6">
            <div className="mb-5 flex items-center justify-between"><span className="text-sm text-midnight-muted">ATS Score</span><span className="font-heading text-3xl font-bold text-midnight-primary">92%</span></div>
            <div className="space-y-3">
              {['Quantified impact', 'Role keyword fit', 'Leadership signals', 'Project clarity'].map((item, index) => (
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
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map(([title, description, Icon]) => (
          <Card key={title}><Icon className="mb-4 h-6 w-6 text-midnight-primary" /><h3 className="font-heading font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-midnight-muted">{description}</p></Card>
        ))}
      </div>
    </section>
    <section className="border-y border-midnight-border/10 bg-midnight-surface py-16">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 md:grid-cols-3">
        {['The AI feedback reads like a senior recruiter reviewed my resume.', 'Our career team uses it to coach candidates faster.', 'The roadmap generator turned vague goals into weekly execution.'].map((quote) => (
          <Card key={quote}><p className="text-sm leading-6 text-midnight-secondary">"{quote}"</p><p className="mt-4 text-sm font-semibold text-midnight-primary">Verified beta user</p></Card>
        ))}
      </div>
    </section>
    <section className="mx-auto max-w-4xl px-4 py-16 text-center">
      <h2 className="font-heading text-3xl font-bold">Ready to run your search like a system?</h2>
      <p className="mt-3 text-midnight-muted">Create your workspace and connect your AI provider.</p>
      <Button className="mt-6"><Link to="/register">Start free</Link></Button>
    </section>
    <footer className="border-t border-midnight-border/10 py-8 text-center text-sm text-midnight-muted">SkillForge AI © 2026</footer>
  </main>
);
