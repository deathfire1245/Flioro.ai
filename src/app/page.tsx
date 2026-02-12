import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BotMessageSquare, UsersRound, MailCheck, CircleDollarSign, LayoutDashboard, CalendarClock, Check, Star } from 'lucide-react';
import mascot from './mascot.png';

import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const features = [
  {
    icon: <BotMessageSquare className="w-8 h-8 text-primary" />,
    title: "AI Chat-Based Setup",
    description: "Configure your entire workflow in minutes through an intuitive conversation with our AI.",
  },
  {
    icon: <UsersRound className="w-8 h-8 text-primary" />,
    title: "Automated Lead Collection",
    description: "Automatically gather leads from various sources based on your specified criteria.",
  },
  {
    icon: <MailCheck className="w-8 h-8 text-primary" />,
    title: "Automated Email Outreach",
    description: "Send personalized emails to your leads at the perfect time, every time.",
  },
  {
    icon: <CircleDollarSign className="w-8 h-8 text-primary" />,
    title: "Token-Based Usage Model",
    description: "Pay only for what you use with a flexible and transparent token system.",
  },
  {
    icon: <LayoutDashboard className="w-8 h-8 text-primary" />,
    title: "Clean Dashboard & Sidebar",
    description: "Monitor your campaigns, track performance, and manage tokens with ease.",
  },
  {
    icon: <CalendarClock className="w-8 h-8 text-primary" />,
    title: "Daily Scheduling / Cron Jobs",
    description: "Set up and automate your outreach tasks to run daily like clockwork.",
  },
];

const howItWorks = [
    {
        step: 1,
        title: "Sign Up",
        description: "Create your Flioro account in seconds and log in to the dashboard.",
    },
    {
        step: 2,
        title: "Configure Workflow",
        description: "Use our AI chat to set up your lead criteria and email campaigns.",
    },
    {
        step: 3,
        title: "Connect APIs",
        description: "Integrate your favorite lead generation and email sending services.",
    },
    {
        step: 4,
        title: "Schedule Automation",
        description: "Set your outreach to run on a daily schedule that works for you.",
    },
    {
        step: 5,
        title: "Track & Optimize",
        description: "Monitor tasks, token usage, and email performance from your dashboard.",
    },
];

const testimonials = [
  {
    name: "Alex Johnson",
    title: "Founder, StartupX",
    avatar: "https://picsum.photos/seed/alex/40/40",
    rating: 5,
    comment: "Flioro revolutionized our lead generation. The AI setup was incredibly fast, and now our outreach runs on autopilot. A must-have tool!",
  },
  {
    name: "Samantha Lee",
    title: "Marketing Head, Innovate LLC",
    avatar: "https://picsum.photos/seed/samantha/40/40",
    rating: 5,
    comment: "We've saved countless hours on manual outreach. The dashboard is clean, and the token system is very fair. Highly recommended!",
  },
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container relative flex h-16 items-center justify-between">
          <div className="flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <Logo />
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium absolute left-1/2 -translate-x-1/2">
            <Link href="#features" className="transition-colors hover:text-primary">Features</Link>
            <Link href="#how-it-works" className="transition-colors hover:text-primary">How It Works</Link>
            <Link href="#pricing" className="transition-colors hover:text-primary">Pricing</Link>
          </nav>
          <div className="flex items-center justify-end space-x-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">
                Sign Up Free
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="hero" className="relative w-full pt-0 pb-16 md:pb-24 lg:pb-32">
          <div className="container px-4 md:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col items-start justify-center space-y-4 text-left">
                <Badge variant="outline">Now in Public Beta</Badge>
                <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl/none">
                  AI-powered lead generation and client outreach automation
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Automated lead collection, client outreach, and daily email automation. Flioro is your all-in-one platform to scale your business.
                </p>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                  <Button size="lg" asChild>
                    <Link href="/signup">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link href="#how-it-works">
                      Learn More
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Image
                  src={mascot}
                  alt="Flioro Mascot"
                  width={600}
                  height={600}
                  priority
                  className="hover:animate-shake"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-20 md:py-32 bg-secondary/50">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything you need, nothing you don't.</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Flioro is packed with powerful features designed to put your growth on autopilot.
                </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-stretch gap-8 py-12 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      {feature.icon}
                      <div>
                        <h3 className="text-xl font-bold">{feature.title}</h3>
                        <p className="text-muted-foreground mt-2">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="w-full py-20 md:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Get started in minutes.</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Our simple, AI-driven process makes setup a breeze.
                    </p>
                </div>
                <div className="relative mx-auto grid max-w-5xl gap-10 py-20 md:grid-cols-5">
                    {/* Base line */}
                    <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-border hidden md:block" />
                    {/* Animated line */}
                    <div className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-primary origin-left animate-line-grow hidden md:block" />

                    {howItWorks.map((step, index) => (
                        <div 
                          key={step.step} 
                          className="relative z-10 flex flex-col items-center text-center gap-4 opacity-0"
                          style={{ animation: `fade-in-up 0.5s ease-out forwards ${0.2 + index * 0.2}s` }}
                        >
                            <div className="absolute -top-12 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg ring-8 ring-background">
                                {step.step}
                            </div>
                            <h3 className="text-xl font-bold mt-4">{step.title}</h3>
                            <p className="text-muted-foreground text-sm">{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="w-full py-20 md:py-32 bg-secondary/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Simple, transparent pricing.</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Choose the plan that's right for you. Cancel anytime.
                    </p>
                </div>
                <div className="mx-auto grid max-w-5xl items-center gap-8 py-12 lg:grid-cols-3 lg:gap-12">
                    <Card>
                        <CardHeader>
                            <CardTitle>Free</CardTitle>
                            <CardDescription>Get a feel for the platform, on us.</CardDescription>
                            <div className="text-4xl font-bold pt-4">$0 <span className="text-lg font-normal text-muted-foreground">/ month</span></div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 200 setup tokens</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 50 emails/day</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant="outline" asChild><Link href="/signup">Get Started</Link></Button>
                        </CardFooter>
                    </Card>
                    <Card className="border-primary shadow-2xl">
                        <CardHeader>
                            <CardTitle>Pro</CardTitle>
                            <CardDescription>For power users and growing teams.</CardDescription>
                            <div className="text-4xl font-bold pt-4">$49 <span className="text-lg font-normal text-muted-foreground">/ month</span></div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ul className="space-y-2 text-muted-foreground">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 2,000 monthly tokens</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> 500 emails/day</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Advanced analytics</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Priority support</li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" asChild><Link href="/signup">Choose Pro</Link></Button>
                        </CardFooter>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Token Pack</CardTitle>
                            <CardDescription>Need more? Top up your tokens anytime.</CardDescription>
                            <div className="text-4xl font-bold pt-4">$10 <span className="text-lg font-normal text-muted-foreground">/ 1000 tokens</span></div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-muted-foreground">
                                Flexible, one-time purchase to fuel your automation needs without a subscription.
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" variant="outline" asChild><Link href="/signup">Buy Tokens</Link></Button>
                        </CardFooter>
                    </Card>
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full py-20 md:py-32">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Loved by teams worldwide.</h2>
                </div>
                <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 lg:grid-cols-2">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.name}>
                            <CardContent className="p-6">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
                                </div>
                                <p className="text-muted-foreground">"{testimonial.comment}"</p>
                            </CardContent>
                            <CardFooter className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </section>

      </main>

      <footer className="border-t bg-secondary/50">
        <div className="container py-8 px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <Logo />
            </div>
            <nav className="flex gap-4 sm:gap-6 text-sm">
                <Link href="#" className="text-muted-foreground hover:text-primary">About</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">Contact</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">Privacy</Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">Terms</Link>
            </nav>
            <p className="text-sm text-muted-foreground">
                © 2024 Flioro. All Rights Reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}
