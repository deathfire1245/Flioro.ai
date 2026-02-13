'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function PricingCards() {
    const [featuredPlanId, setFeaturedPlanId] = useState('pro');
    
    const plans = [
        {
            id: 'free',
            title: 'Free',
            description: 'Get a feel for the platform, on us.',
            price: '$0',
            priceSuffix: '/ month',
            features: ['200 setup tokens', '50 emails/day'],
            isParagraph: false,
            buttonText: 'Get Started',
        },
        {
            id: 'pro',
            title: 'Pro',
            description: 'For power users and growing teams.',
            price: '$49',
            priceSuffix: '/ month',
            features: [
                '2,000 monthly tokens',
                '500 emails/day',
                'Advanced analytics',
                'Priority support',
            ],
            isParagraph: false,
            buttonText: 'Choose Pro',
        },
        {
            id: 'token-pack',
            title: 'Token Pack',
            description: 'Need more? Top up your tokens anytime.',
            price: '$10',
            priceSuffix: '/ 1000 tokens',
            paragraph: 'Flexible, one-time purchase to fuel your automation needs without a subscription.',
            isParagraph: true,
            buttonText: 'Buy Tokens',
        },
    ];

    return (
        <div 
            className="mx-auto grid max-w-5xl items-center gap-8 py-12 lg:grid-cols-3 lg:gap-12"
            onMouseLeave={() => setFeaturedPlanId('pro')}
        >
            {plans.map((plan) => (
                <Card
                    key={plan.id}
                    onMouseEnter={() => setFeaturedPlanId(plan.id)}
                    className={cn(
                        'transition-all duration-300 ease-in-out hover:ring-2 hover:ring-primary',
                        featuredPlanId === plan.id
                            ? 'scale-105 shadow-2xl border-primary z-10'
                            : 'scale-95'
                    )}
                >
                    <CardHeader>
                        <CardTitle>{plan.title}</CardTitle>
                        <CardDescription>{plan.description}</CardDescription>
                        <div className="text-4xl font-bold pt-4">
                            {plan.price} <span className="text-lg font-normal text-muted-foreground">{plan.priceSuffix}</span>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {plan.isParagraph ? (
                            <p className="text-muted-foreground">{plan.paragraph}</p>
                        ) : (
                            <ul className="space-y-2 text-muted-foreground">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2">
                                        <Check className="w-4 h-4 text-primary" /> {feature}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                    <CardFooter>
                        <Button
                            className="w-full"
                            variant={featuredPlanId === plan.id ? 'default' : 'outline'}
                            asChild
                        >
                            <Link href="/signup">{plan.buttonText}</Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
