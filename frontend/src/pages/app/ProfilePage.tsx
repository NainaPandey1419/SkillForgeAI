import { useEffect, useMemo, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { Briefcase, ExternalLink, FileText, Github, Globe, Linkedin, Mail, MapPin, Phone, ShieldCheck, UserRound } from 'lucide-react';
import { useDashboardQuery, useResumesQuery } from '@/api/appApi';
import { useProfileQuery, useUpdateProfileMutation } from '@/api/authApi';
import { setUser } from '@/features/auth/authSlice';
import { pushToast } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import type { User } from '@/types';

type ProfileForm = Partial<User>;

const nullable = (value?: string | null) => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export const ProfilePage = () => {
  const dispatch = useAppDispatch();
  const { data: profile } = useProfileQuery();
  const { data: resumes = [] } = useResumesQuery();
  const { data: dashboard } = useDashboardQuery();
  const [updateProfile, updateState] = useUpdateProfileMutation();
  const { register, handleSubmit, reset, watch } = useForm<ProfileForm>();
  const watched = watch();
  const latestResume = resumes[0];
  const latestAnalysis = latestResume?.analyses?.[0];

  useEffect(() => {
    if (profile) reset(profile);
  }, [profile, reset]);

  const completion = useMemo(() => {
    const fields = [
      watched.name,
      profile?.email,
      watched.headline,
      watched.location,
      watched.phone,
      watched.bio,
      watched.targetRole,
      watched.linkedinUrl,
      latestResume?.id
    ];
    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [latestResume?.id, profile?.email, watched.bio, watched.headline, watched.linkedinUrl, watched.location, watched.name, watched.phone, watched.targetRole]);

  const submit = handleSubmit(async (values) => {
    const user = await updateProfile({
      name: values.name?.trim(),
      headline: nullable(values.headline),
      location: nullable(values.location),
      avatarUrl: nullable(values.avatarUrl),
      phone: nullable(values.phone),
      websiteUrl: nullable(values.websiteUrl),
      linkedinUrl: nullable(values.linkedinUrl),
      githubUrl: nullable(values.githubUrl),
      portfolioUrl: nullable(values.portfolioUrl),
      bio: nullable(values.bio),
      targetRole: nullable(values.targetRole),
      yearsExperience: values.yearsExperience ? Number(values.yearsExperience) : null,
      openToWork: Boolean(values.openToWork)
    }).unwrap();
    dispatch(setUser(user));
    dispatch(pushToast({ title: 'Profile updated', description: 'Your recruiter profile was saved.' }));
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <h1 className="font-heading text-3xl font-bold">Profile</h1>
          <p className="mt-1 text-midnight-muted">Edit your personal details and preview what a recruiter sees.</p>
        </div>
        <div className="rounded-2xl border border-midnight-border/10 bg-midnight-surface px-4 py-3 text-sm text-midnight-muted">
          Recruiter readiness: <span className="font-semibold text-midnight-primary">{completion}%</span>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <RecruiterPreview
          profile={profile}
          completion={completion}
          latestResumeTitle={latestResume?.title}
          atsScore={latestAnalysis?.atsScore}
          resumeCount={resumes.length}
          aiGenerations={dashboard?.stats.aiGenerations ?? 0}
        />

        <Card>
          <form onSubmit={submit} className="space-y-5">
            <SectionTitle title="Personal details" description="These fields shape your recruiter-facing profile." />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name"><Input {...register('name')} placeholder="Your name" /></Field>
              <Field label="Location"><Input {...register('location')} placeholder="City, country or remote" /></Field>
              <Field label="Phone"><Input {...register('phone')} placeholder="+1 555 0100" /></Field>
              <Field label="Avatar URL"><Input {...register('avatarUrl')} placeholder="https://..." /></Field>
            </div>

            <SectionTitle title="Career positioning" description="Make your current direction obvious at a glance." />
            <Field label="Professional headline"><Input {...register('headline')} placeholder="Full-stack engineer building AI products" /></Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Target role"><Input {...register('targetRole')} placeholder="AI Product Engineer" /></Field>
              <Field label="Years of experience"><Input type="number" min={0} max={60} {...register('yearsExperience')} placeholder="5" /></Field>
            </div>
            <Field label="About"><Textarea className="min-h-32" {...register('bio')} placeholder="A concise professional summary for recruiters." /></Field>
            <label className="flex items-center gap-3 rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4 text-sm text-midnight-secondary">
              <input type="checkbox" className="h-4 w-4 accent-current" {...register('openToWork')} />
              Open to new opportunities
            </label>

            <SectionTitle title="Links" description="Add the places recruiters expect to inspect." />
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="LinkedIn"><Input {...register('linkedinUrl')} placeholder="https://linkedin.com/in/..." /></Field>
              <Field label="GitHub"><Input {...register('githubUrl')} placeholder="https://github.com/..." /></Field>
              <Field label="Portfolio"><Input {...register('portfolioUrl')} placeholder="https://..." /></Field>
              <Field label="Website"><Input {...register('websiteUrl')} placeholder="https://..." /></Field>
            </div>

            <Button loading={updateState.isLoading}>Save profile</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

const RecruiterPreview = ({
  profile,
  completion,
  latestResumeTitle,
  atsScore,
  resumeCount,
  aiGenerations
}: {
  profile?: User;
  completion: number;
  latestResumeTitle?: string;
  atsScore?: number;
  resumeCount: number;
  aiGenerations: number;
}) => (
  <div className="space-y-4">
    <Card className="overflow-hidden p-0">
      <div className="border-b border-midnight-border/10 bg-midnight-elevated p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end">
          <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-midnight-border/10 bg-midnight-surface">
            {profile?.avatarUrl ? <img className="h-full w-full rounded-2xl object-cover" src={profile.avatarUrl} alt={profile.name} /> : <UserRound className="h-10 w-10" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap gap-2">
              <span className="rounded-full border border-midnight-border/10 px-3 py-1 text-xs text-midnight-secondary">
                {profile?.openToWork === false ? 'Not actively looking' : 'Open to work'}
              </span>
              {profile?.targetRole && <span className="rounded-full border border-midnight-border/10 px-3 py-1 text-xs text-midnight-secondary">{profile.targetRole}</span>}
            </div>
            <h2 className="truncate font-heading text-3xl font-bold">{profile?.name ?? 'Your name'}</h2>
            <p className="mt-2 text-midnight-secondary">{profile?.headline ?? 'Add a clear headline for recruiters.'}</p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-midnight-muted">
              {profile?.location && <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {profile.location}</span>}
              {profile?.email && <span className="flex items-center gap-1"><Mail className="h-4 w-4" /> {profile.email}</span>}
              {profile?.phone && <span className="flex items-center gap-1"><Phone className="h-4 w-4" /> {profile.phone}</span>}
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-heading text-lg font-semibold">About</h3>
        <p className="mt-3 min-h-24 text-sm leading-7 text-midnight-secondary">
          {profile?.bio ?? 'Write a recruiter-ready summary with your strongest roles, domains, technical strengths, and measurable impact.'}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <ProfileLink href={profile?.linkedinUrl} icon={<Linkedin className="h-4 w-4" />} label="LinkedIn" />
          <ProfileLink href={profile?.githubUrl} icon={<Github className="h-4 w-4" />} label="GitHub" />
          <ProfileLink href={profile?.portfolioUrl} icon={<Briefcase className="h-4 w-4" />} label="Portfolio" />
          <ProfileLink href={profile?.websiteUrl} icon={<Globe className="h-4 w-4" />} label="Website" />
        </div>
      </div>
    </Card>

    <div className="grid gap-4 md:grid-cols-2">
      <ProfileMetric icon={<ShieldCheck className="h-4 w-4" />} label="Readiness" value={`${completion}%`} />
      <ProfileMetric icon={<FileText className="h-4 w-4" />} label="Resumes" value={String(resumeCount)} />
      <ProfileMetric icon={<Briefcase className="h-4 w-4" />} label="Experience" value={profile?.yearsExperience != null ? `${profile.yearsExperience} yrs` : 'Not set'} />
      <ProfileMetric icon={<ExternalLink className="h-4 w-4" />} label="AI work" value={String(aiGenerations)} />
    </div>

    <Card>
      <h3 className="font-heading text-lg font-semibold">Resume</h3>
      <div className="mt-4 rounded-2xl border border-midnight-border/10 bg-midnight-elevated p-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-semibold text-midnight-primary">{latestResumeTitle ?? 'No resume uploaded yet'}</p>
            <p className="mt-1 text-sm text-midnight-muted">{latestResumeTitle ? 'Latest resume attached to this profile.' : 'Upload a resume to make this profile recruiter-ready.'}</p>
          </div>
          <div className="rounded-xl border border-midnight-border/10 px-3 py-2 text-sm font-semibold text-midnight-primary">
            {atsScore != null ? `${atsScore}% ATS` : 'No ATS'}
          </div>
        </div>
      </div>
    </Card>
  </div>
);

const SectionTitle = ({ title, description }: { title: string; description: string }) => (
  <div>
    <h2 className="font-heading text-lg font-semibold">{title}</h2>
    <p className="mt-1 text-sm text-midnight-muted">{description}</p>
  </div>
);

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="space-y-2 text-sm text-midnight-secondary">
    {label}
    {children}
  </label>
);

const ProfileLink = ({ href, icon, label }: { href?: string | null; icon: ReactNode; label: string }) => {
  if (!href) return null;
  return (
    <a className="inline-flex items-center gap-2 rounded-xl border border-midnight-border/10 px-3 py-2 text-sm text-midnight-secondary hover:bg-midnight-elevated hover:text-midnight-primary" href={href} target="_blank" rel="noreferrer">
      {icon}
      {label}
    </a>
  );
};

const ProfileMetric = ({ icon, label, value }: { icon: ReactNode; label: string; value: string }) => (
  <div className="rounded-2xl border border-midnight-border/10 bg-midnight-surface p-4">
    <div className="flex items-center gap-2 text-midnight-muted">
      {icon}
      <span className="text-sm">{label}</span>
    </div>
    <p className="mt-2 font-heading text-2xl font-semibold text-midnight-primary">{value}</p>
  </div>
);
