'use client';

import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useAuth } from '@/firebase';
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { Chatbot, type Config as OnboardingConfig } from '@/components/chatbot';
import { Loader } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  useEffect(() => {
    if (user && db) {
      const userDocRef = doc(db, 'users', user.uid);
      getDoc(userDocRef).then((docSnap) => {
        if (docSnap.exists() && docSnap.data().onboardingComplete) {
          router.push('/dashboard');
        }
      });
    }
  }, [user, db, router]);

  const handleOnboardingComplete = async (config: OnboardingConfig) => {
    if (!user || !db) return;

    const userDocRef = doc(db, 'users', user.uid);
    try {
      await updateDoc(userDocRef, {
        onboardingComplete: true,
        updatedAt: serverTimestamp(),
      });
      // In a real app, you'd create the first workflow here with the 'config' data.
      toast({
        title: 'Onboarding Complete!',
        description: 'Redirecting you to the dashboard...',
      });
      router.push('/dashboard');
    } catch (error) {
      console.error('Error completing onboarding:', error);
      toast({
        variant: 'destructive',
        title: 'Onboarding Failed',
        description: 'Could not save your configuration. Please try again.',
      });
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="flex h-dvh w-full items-center justify-center">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container flex min-h-dvh items-center justify-center bg-background py-12">
      <Chatbot onOnboardingComplete={handleOnboardingComplete} />
    </div>
  );
}
