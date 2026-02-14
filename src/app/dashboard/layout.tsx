
'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import Link from 'next/link';
import { LogOut, Menu, Loader } from 'lucide-react';
import Image from 'next/image';
import Sidebar from '@/components/dashboard/sidebar';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import mascot from '@/app/mascot.png';
import { useUser, useFirestore } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getAuth, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading: loading } = useUser();
  const router = useRouter();
  const db = useFirestore();

  useEffect(() => {
    if (loading || !db) return; // Wait for user and db to be available

    if (!user) {
      router.push('/login');
      return;
    }

    // Check for onboarding completion
    const userDocRef = doc(db, 'users', user.uid);
    getDoc(userDocRef).then((docSnap) => {
      if (docSnap.exists()) {
        if (!docSnap.data().onboardingComplete) {
          router.push('/onboarding');
        }
      } else {
        // This case can happen if DB write fails after signup.
        // Log out the user to force a clean login/signup flow.
        signOut(getAuth());
      }
    });
  }, [user, loading, db, router]);

  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    router.push('/login');
  };

  if (loading || !user) {
    return (
      <div className="flex h-dvh w-full items-center justify-center">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }
  
  return (
    <div className="grid min-h-dvh w-full md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr]">
      <div className="hidden border-r bg-background md:block">
        <Sidebar />
      </div>
      <div className="flex flex-col">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="shrink-0 md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
                <Sidebar />
            </SheetContent>
          </Sheet>
          
          <div className="flex w-full items-center justify-end gap-4">
            <div className="flex items-center gap-2 rounded-md border bg-secondary px-3 py-1.5 text-sm font-medium">
                <Image src={mascot} alt="Token" width={24} height={24} />
                <span className="font-semibold">180</span>
            </div>
            <Avatar>
              {user.photoURL ? (
                <Image src={user.photoURL} alt="User avatar" width={40} height={40} />
              ) : (
                <AvatarFallback>{user.email?.charAt(0).toUpperCase()}</AvatarFallback>
              )}
            </Avatar>
            <Button variant="ghost" size="icon" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Logout</span>
            </Button>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
