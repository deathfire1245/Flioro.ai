import { Chatbot } from '@/components/chatbot';
import { redirect } from 'next/navigation';

export default function DashboardPage() {
  const user = true; // Replace with actual user authentication check

  if (!user) {
    redirect('/login');
  }

  return (
    <div className="container py-8">
      <Chatbot />
    </div>
  );
}
