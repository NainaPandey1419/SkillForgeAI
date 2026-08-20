import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { KeyRound, Moon, TimerReset } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { FormField } from '@/components/ui/FormField';
import { Input } from '@/components/ui/Input';
import { useUpdatePasswordMutation } from '@/api/authApi';
import { logout } from '@/features/auth/authSlice';
import { pushToast } from '@/features/ui/uiSlice';
import { toggleTheme } from '@/features/ui/uiSlice';
import { useAppDispatch } from '@/hooks/redux';
import { loadSessionPreferences, saveSessionPreferences } from '@/services/storage';

type PasswordForm = {
  currentPassword: string;
  newPassword: string;
};

export const SettingsPage = () => {
  const dispatch = useAppDispatch();
  const preferences = loadSessionPreferences();
  const { register, handleSubmit, reset } = useForm<PasswordForm>();
  const [updatePassword, updateState] = useUpdatePasswordMutation();

  useEffect(() => {
    reset({ currentPassword: '', newPassword: '' });
  }, [reset]);

  const changeTimeout = (timeoutMinutes: number) => {
    saveSessionPreferences({ ...loadSessionPreferences(), timeoutMinutes });
    dispatch(pushToast({ title: 'Session timeout updated', description: `You will be signed out after ${timeoutMinutes} minutes of inactivity.` }));
  };

  const submitPassword = handleSubmit(async (values) => {
    await updatePassword(values).unwrap();
    dispatch(pushToast({ title: 'Password updated', description: 'Please sign in again with your new password.' }));
    dispatch(logout());
  });

  return (
    <div className="space-y-5">
      <h1 className="font-heading text-3xl font-bold">Settings</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="font-heading font-semibold">Appearance</h2>
          <Button className="mt-4" variant="secondary" onClick={() => dispatch(toggleTheme())}><Moon className="h-4 w-4" /> Toggle dark mode</Button>
        </Card>

        <Card>
          <div className="flex items-center gap-2">
            <TimerReset className="h-5 w-5 text-midnight-muted" />
            <h2 className="font-heading font-semibold">Session timeout</h2>
          </div>
          <p className="mt-2 text-sm text-midnight-muted">Choose how long the app should stay active when you are not using it.</p>
          <select
            className="mt-4 h-11 w-full rounded-xl border border-midnight-border/10 bg-midnight-elevated px-3 text-sm text-midnight-primary outline-none"
            defaultValue={preferences.timeoutMinutes}
            onChange={(event) => changeTimeout(Number(event.target.value))}
          >
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={120}>2 hours</option>
            <option value={240}>4 hours</option>
          </select>
        </Card>

        <Card className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-midnight-muted" />
            <h2 className="font-heading font-semibold">Update password</h2>
          </div>
          <form onSubmit={submitPassword} className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
            <FormField label="Current password"><Input type="password" {...register('currentPassword', { required: true, minLength: 8 })} /></FormField>
            <FormField label="New password"><Input type="password" {...register('newPassword', { required: true, minLength: 8 })} /></FormField>
            <Button loading={updateState.isLoading}>Update</Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
