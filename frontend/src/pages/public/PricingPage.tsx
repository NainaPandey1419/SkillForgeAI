import { Check } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export const PricingPage = () => (
  <main className="mx-auto max-w-6xl px-4 py-16"><h1 className="font-heading text-4xl font-bold">Pricing built for momentum</h1><div className="mt-8 grid gap-4 md:grid-cols-3">{['Starter', 'Pro', 'Teams'].map((plan, i) => <Card key={plan}><h2 className="font-heading text-xl font-bold">{plan}</h2><p className="mt-2 font-heading text-3xl font-bold">${[0, 19, 49][i]}<span className="text-sm font-normal text-midnight-muted">/mo</span></p>{['Resume AI', 'Career chat', 'Job tracker', 'Roadmaps'].map((f) => <p key={f} className="mt-3 flex gap-2 text-sm text-midnight-secondary"><Check className="h-4 w-4 text-midnight-primary" /> {f}</p>)}<Button className="mt-6 w-full" variant={i === 1 ? 'primary' : 'secondary'}>Choose {plan}</Button></Card>)}</div></main>
);
