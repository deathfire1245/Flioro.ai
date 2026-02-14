'use client';

import { useRouter } from 'next/navigation';
import { useUser, useFirestore } from '@/firebase';
import { doc, getDoc, updateDoc, serverTimestamp, collection, addDoc } from 'firebase/firestore';
import { Chatbot, type Config as OnboardingConfig } from '@/components/chatbot';
import { Loader } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function OnboardingPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const db = useFirestore();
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
    const workflowsColRef = collection(db, 'users', user.uid, 'leadAutomationWorkflows');
    const timestamp = serverTimestamp();

    const newWorkflowData = {
        userId: user.uid,
        name: `${config.niche} - ${config.location}`,
        description: config.filters || `Automated workflow for ${config.niche} in ${config.location}.`,
        targetClientTypes: [config.niche],
        dataPointsRequired: config.dataToCollect,
        emailTemplateContent: config.emailTemplate,
        dailyEmailLimit: config.dailyLimit,
        dailyEmailTime: `${config.sendTime} ${config.timezone}`,
        status: 'Paused',
        createdAt: timestamp,
        updatedAt: timestamp,
      };

    try {
      // 1. Create the first workflow from onboarding data
      await addDoc(workflowsColRef, newWorkflowData);

      // 2. Mark onboarding as complete for the user
      await updateDoc(userDocRef, {
        onboardingComplete: true,
        updatedAt: timestamp,
      });

      toast({
        title: 'Onboarding Complete!',
        description: "We've saved your first workflow. Redirecting you to the dashboard...",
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
