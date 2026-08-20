import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { Chrome } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { useGoogleAuthMutation, useRegisterMutation } from '@/api/authApi';
import { setCredentials } from '@/features/auth/authSlice';
import { pushToast } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';
import { emailRegex } from '@/utils/validation';

const schema = z.object({ name: z.string().min(2), email: z.string().regex(emailRegex, 'Enter a valid email'), password: z.string().min(8) });
type Form = z.infer<typeof schema>;

export const RegisterPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });
  const [registerUser, { isLoading }] = useRegisterMutation();
  const [googleAuth, googleState] = useGoogleAuthMutation();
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

  const submit = handleSubmit(async (values) => {
    const result = await registerUser(values).unwrap();
    dispatch(setCredentials(result));
    navigate('/app/dashboard');
  });

  const continueWithGoogle = () => {
    if (!googleClientId || !window.google) {
      dispatch(pushToast({ title: 'Google signup unavailable', description: 'Add VITE_GOOGLE_CLIENT_ID and reload the page.', tone: 'error' }));
      return;
    }
    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: async ({ credential }: { credential: string }) => {
        const result = await googleAuth({ idToken: credential }).unwrap();
        dispatch(setCredentials(result));
        navigate('/app/dashboard');
      }
    });
    window.google.accounts.id.prompt();
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center px-4">
      <Card className="w-full">
        <h1 className="font-heading text-2xl font-bold">Create your account</h1>
        <Button className="mt-6 w-full" variant="secondary" type="button" loading={googleState.isLoading} onClick={continueWithGoogle}><Chrome className="h-4 w-4" /> Sign up with Google</Button>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <FormField label="Name" error={errors.name?.message}><Input placeholder="Your name" {...register('name')} /></FormField>
          <FormField label="Email" error={errors.email?.message}><Input placeholder="you@example.com" {...register('email')} /></FormField>
          <FormField label="Password" error={errors.password?.message}><Input placeholder="At least 8 characters" type="password" {...register('password')} /></FormField>
          <Button className="w-full" loading={isLoading}>Start free</Button>
        </form>
        <p className="mt-4 text-sm text-midnight-muted">Already registered? <Link className="font-semibold text-midnight-primary underline underline-offset-4" to="/login">Sign in</Link></p>
      </Card>
    </div>
  );
};
