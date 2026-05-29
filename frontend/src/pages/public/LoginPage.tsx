import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useLoginMutation } from '@/api/authApi';
import { setCredentials } from '@/features/auth/authSlice';
import { pushToast } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';

const schema = z.object({ email: z.string().email(), password: z.string().min(8) });
type Form = z.infer<typeof schema>;

export const LoginPage = () => {
  const { register, handleSubmit } = useForm<Form>({ resolver: zodResolver(schema) });
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const submit = handleSubmit(async (values) => {
    const result = await login(values).unwrap();
    dispatch(setCredentials(result));
    dispatch(pushToast({ title: 'Signed in', description: 'Your workspace is ready.' }));
    navigate('/app/dashboard');
  });
  return <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center px-4"><Card className="w-full"><h1 className="font-heading text-2xl font-bold">Welcome back</h1><form onSubmit={submit} className="mt-6 space-y-4"><Input placeholder="Email" {...register('email')} /><Input placeholder="Password" type="password" {...register('password')} /><Button className="w-full" loading={isLoading}>Login</Button></form><p className="mt-4 text-sm text-midnight-muted">No account? <Link className="font-semibold text-midnight-primary underline underline-offset-4" to="/register">Create one</Link></p></Card></div>;
};
