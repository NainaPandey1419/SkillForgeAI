import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useRegisterMutation } from '@/api/authApi';
import { setCredentials } from '@/features/auth/authSlice';
import { useAppDispatch } from '@/hooks/redux';

const schema = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) });
type Form = z.infer<typeof schema>;

export const RegisterPage = () => {
  const { register, handleSubmit } = useForm<Form>({ resolver: zodResolver(schema) });
  const [registerUser, { isLoading }] = useRegisterMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const submit = handleSubmit(async (values) => {
    const result = await registerUser(values).unwrap();
    dispatch(setCredentials(result));
    navigate('/app/dashboard');
  });
  return <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center px-4"><Card className="w-full"><h1 className="font-heading text-2xl font-bold">Create your account</h1><form onSubmit={submit} className="mt-6 space-y-4"><Input placeholder="Name" {...register('name')} /><Input placeholder="Email" {...register('email')} /><Input placeholder="Password" type="password" {...register('password')} /><Button className="w-full" loading={isLoading}>Start free</Button></form></Card></div>;
};
