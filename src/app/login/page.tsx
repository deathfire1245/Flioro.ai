import { AuthForm } from '@/components/auth/auth-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Login | Flioro',
};

export default function LoginPage() {
  return <AuthForm />;
}
