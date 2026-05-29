import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/hooks/redux';

export const ProtectedRoute = ({ adminOnly = false }: { adminOnly?: boolean }) => {
  const user = useAppSelector((state) => state.auth.user);
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'ADMIN') return <Navigate to="/app/dashboard" replace />;
  return <Outlet />;
};
