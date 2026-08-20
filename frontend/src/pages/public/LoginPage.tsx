import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { Chrome, KeyRound } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { useGoogleAuthMutation, useLoginMutation, useRequestPasswordOtpMutation, useResetPasswordMutation } from '@/api/authApi';
import { setCredentials } from '@/features/auth/authSlice';
import { pushToast } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';
import { emailRegex } from '@/utils/validation';

declare global {
  interface Window {
    google?: { accounts: { id: { initialize: (options: unknown) => void; prompt: () => void } } };
  }
}

const schema = z.object({ email: z.string().regex(emailRegex, 'Enter a valid email'), password: z.string().min(8) });
const resetSchema = z.object({ email: z.string().regex(emailRegex, 'Enter a valid email'), otp: z.string().regex(/^\d{6}$/, 'Enter the 6 digit OTP'), password: z.string().min(8) });
type Form = z.infer<typeof schema>;
type ResetForm = z.infer<typeof resetSchema>;

export const LoginPage = () => {
  const [showReset, setShowReset] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });
  const resetForm = useForm<ResetForm>({ resolver: zodResolver(resetSchema) });
  const [login, { isLoading }] = useLoginMutation();
  const [googleAuth, googleState] = useGoogleAuthMutation();
  const [requestOtp, otpState] = useRequestPasswordOtpMutation();
  const [resetPassword, resetState] = useResetPasswordMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined;

  useEffect(() => {
    if (!googleClientId || document.querySelector('script[src="https://accounts.google.com/gsi/client"]')) return;
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    document.body.appendChild(script);
  }, [googleClientId]);

  const finishAuth = (result: Awaited<ReturnType<typeof login>> extends { data: infer R } ? R : never) => {
    dispatch(setCredentials(result));
    dispatch(pushToast({ title: 'Signed in', description: 'Your workspace is ready.' }));
    navigate('/app/dashboard');
  };

  const submit = handleSubmit(async (values) => {
    const result = await login(values).unwrap();
    finishAuth(result as never);
  });

  const continueWithGoogle = () => {
    if (!googleClientId || !window.google) {
      dispatch(pushToast({ title: 'Google sign-in unavailable', description: 'Add VITE_GOOGLE_CLIENT_ID and reload the page.', tone: 'error' }));
      return;
    }
    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: async ({ credential }: { credential: string }) => {
        const result = await googleAuth({ idToken: credential }).unwrap();
        finishAuth(result as never);
      }
    });
    window.google.accounts.id.prompt();
  };

  const sendOtp = resetForm.handleSubmit(async ({ email }) => {
    const result = await requestOtp({ email }).unwrap();
    dispatch(pushToast({ title: 'OTP requested', description: result.devOtp ? `Development OTP: ${result.devOtp}` : result.message }));
  });

  const resetSubmit = resetForm.handleSubmit(async (values) => {
    await resetPassword(values).unwrap();
    dispatch(pushToast({ title: 'Password reset', description: 'Please sign in with your new password.' }));
    setShowReset(false);
  });

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center px-4">
      <Card className="w-full">
        <h1 className="font-heading text-2xl font-bold">Welcome back</h1>
        <Button className="mt-6 w-full" variant="secondary" type="button" loading={googleState.isLoading} onClick={continueWithGoogle}><Chrome className="h-4 w-4" /> Continue with Google</Button>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <FormField label="Email" error={errors.email?.message}><Input placeholder="you@example.com" {...register('email')} /></FormField>
          <FormField label="Password" error={errors.password?.message}><Input placeholder="Password" type="password" {...register('password')} /></FormField>
          <Button className="w-full" loading={isLoading}>Login</Button>
        </form>
        <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-midnight-primary underline underline-offset-4" type="button" onClick={() => setShowReset((value) => !value)}><KeyRound className="h-4 w-4" /> Forgot password?</button>
        {showReset && (
          <form onSubmit={resetSubmit} className="mt-5 space-y-3 rounded-xl border border-midnight-border/10 bg-midnight-elevated p-4">
            <FormField label="Account email" error={resetForm.formState.errors.email?.message}><Input {...resetForm.register('email')} placeholder="you@example.com" /></FormField>
            <Button type="button" variant="secondary" loading={otpState.isLoading} onClick={sendOtp}>Send OTP</Button>
            <FormField label="OTP" error={resetForm.formState.errors.otp?.message}><Input {...resetForm.register('otp')} placeholder="123456" /></FormField>
            <FormField label="New password" error={resetForm.formState.errors.password?.message}><Input {...resetForm.register('password')} type="password" placeholder="At least 8 characters" /></FormField>
            <Button className="w-full" loading={resetState.isLoading}>Reset password</Button>
          </form>
        )}
        <p className="mt-4 text-sm text-midnight-muted">No account? <Link className="font-semibold text-midnight-primary underline underline-offset-4" to="/register">Create one</Link></p>
      </Card>
    </div>
  );
};
