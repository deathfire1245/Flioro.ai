
"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Loader } from "lucide-react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Logo from "@/components/logo";
import { useState, useEffect } from "react";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { useToast } from "@/hooks/use-toast";
import { GoogleIcon } from "../icons/google";
import { Separator } from "../ui/separator";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type AuthFormProps = {
  isSignup?: boolean;
};

export function AuthForm({ isSignup = false }: AuthFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const { user, isUserLoading: userLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    // This effect will run on initial load if the user is already logged in.
    if (!userLoading && user && db) {
      const userDocRef = doc(db, 'users', user.uid);
      getDoc(userDocRef).then((docSnap) => {
        if (docSnap.exists() && docSnap.data().onboardingComplete) {
          router.push('/dashboard');
        } else {
          // New user from a previous session, or existing user who hasn't finished onboarding
          router.push('/onboarding');
        }
      });
    }
  }, [user, userLoading, db, router]);

  const createUserProfileDocument = async (user: User) => {
    if (!db) return;
    const userDocRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
      try {
        const { email, displayName, photoURL } = user;
        const timestamp = serverTimestamp();
        await setDoc(userDocRef, {
          id: user.uid,
          email,
          displayName: displayName || email?.split('@')[0] || 'User',
          photoURL: photoURL || '',
          subscriptionPlan: 'free',
          tokensRemaining: 200,
          isAutomationPaused: false,
          onboardingComplete: false,
          createdAt: timestamp,
          updatedAt: timestamp,
        });
      } catch (error) {
        console.error("Error creating user document:", error);
        toast({
          variant: "destructive",
          title: "Error creating profile",
          description: "Could not create your user profile.",
        });
      }
    }
  };

  const handleAuthSuccess = async (user: User) => {
    if (!db) {
      toast({ variant: 'destructive', title: 'Database service not available.' });
      setIsSubmitting(false);
      return;
    }
    const userDocRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userDocRef);

    if (!userDoc.exists()) {
      await createUserProfileDocument(user);
      router.push('/onboarding');
    } else {
      if (userDoc.data()?.onboardingComplete) {
        router.push('/dashboard');
      } else {
        router.push('/onboarding');
      }
    }
  };
  
  const handleAuthError = (error: any) => {
    let title = "An error occurred";
    let description = "Please try again.";

    switch (error.code) {
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        title = 'Invalid Credentials';
        description = 'The email or password you entered is incorrect.';
        break;
      case 'auth/email-already-in-use':
        title = 'Email Already in Use';
        description = 'An account with this email already exists. Please log in.';
        break;
      case 'auth/weak-password':
        title = 'Weak Password';
        description = 'Your password must be at least 6 characters long.';
        break;
      default:
        console.error("Firebase Auth Error:", error);
        break;
    }

    toast({
      variant: "destructive",
      title: title,
      description: description,
    });
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!auth) {
      toast({ variant: "destructive", title: "Authentication service not available." });
      return;
    }
    
    setIsSubmitting(true);
    try {
      let userCredential;
      if (isSignup) {
        userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
        await createUserProfileDocument(userCredential.user);
        router.push('/onboarding');
      } else {
        userCredential = await signInWithEmailAndPassword(auth, values.email, values.password);
        await handleAuthSuccess(userCredential.user);
      }
    } catch (error: any) {
      handleAuthError(error);
    } finally {
      setIsSubmitting(false);
    }
  }

  const handleGoogleSignIn = async () => {
     if (!auth) {
      toast({ variant: "destructive", title: "Authentication service not available." });
      return;
    }
    setIsSubmitting(true);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await handleAuthSuccess(result.user);
    } catch (error: any) {
      handleAuthError(error);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Updated loading state to prevent flash of content
  if (userLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <Loader className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  // If user is already logged in, the useEffect above will handle redirection.
  // This prevents the form from rendering unnecessarily.
  if (user) {
    return null;
  }


  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-4">
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader className="text-center">
          <Link href="/" className="mb-4 flex justify-center">
            <Logo />
          </Link>
          <CardTitle className="font-headline text-2xl">
            {isSignup ? "Create an Account" : "Welcome Back"}
          </CardTitle>
          <CardDescription>
            {isSignup
              ? "Enter your details to get started."
              : "Sign in to access your dashboard."}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
           <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} disabled={isSubmitting} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && <Loader className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Please wait...' : (isSignup ? 'Sign Up' : 'Login')}
              </Button>
            </form>
          </Form>
           <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with
              </span>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isSubmitting}>
            <GoogleIcon className="mr-2 h-4 w-4" />
            Google
          </Button>
        </CardContent>
        <CardFooter className="flex justify-center text-sm">
          {isSignup ? (
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-primary hover:underline">
                Login
              </Link>
            </p>
          ) : (
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <Link href="/signup" className="font-medium text-primary hover:underline">
                Sign Up
              </Link>
            </p>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
