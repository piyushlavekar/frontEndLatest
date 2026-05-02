import { useSelector } from 'react-redux';

export const useAuth = () => {
  const { user, status } = useSelector((s) => s.auth);
  return { user, status, isAuthenticated: Boolean(user) };
};
