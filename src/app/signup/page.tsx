import { AuthForm } from '@/components/auth/auth-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up | LeadFlow AI',
};

export default function SignupPage() {
  return <AuthForm isSignup />;
}
