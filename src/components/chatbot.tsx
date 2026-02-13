'use client';

import { useState } from 'react';
import { useForm, type FieldName } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Check, Loader, Send, User, Sparkles, ArrowLeft } from 'lucide-react';

import { workflowInitiation } from '@/ai/flows/workflow-initiation';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';

// New structured config
export type Config = {
  location: string;
  niche: string;
  filters?: string;
  dataToCollect: string[];
  leadApiKey: string;
  emailApiKey: string;
  emailTemplate: string;
  dailyLimit: number;
  sendTime: string;
  timezone: string;
};

const formSchema = z.object({
  location: z.string().min(2, 'Location is required.'),
  niche: z.string().min(2, 'Niche/Industry is required.'),
  filters: z.string().optional(),
  dataToCollect: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: 'You have to select at least one item.',
  }),
  leadApiKey: z.string().min(5, 'A valid API key is required.'),
  emailApiKey: z.string().min(5, 'A valid API key is required.'),
  emailTemplate: z.string().min(20, 'Your email template seems a bit short.').refine(
    (val) => val.includes('{{name}}') && val.includes('{{company}}'),
    'Template must include {{name}} and {{company}} placeholders.'
  ),
  dailyLimit: z.coerce.number().min(1, 'Daily limit must be at least 1.'),
  sendTime: z.string().min(1, 'Send time is required.'),
  timezone: z.string().min(2, 'Timezone is required.'),
});

const dataToCollectItems = [
  { id: 'emails', label: 'Emails' },
  { id: 'websites', label: 'Websites' },
  { id: 'phones', label: 'Phone Numbers' },
];

const steps = [
  {
    id: 0,
    title: "Welcome!",
    message: "Welcome to Flioro! I'll help you set up your automated lead generation. Shall we begin?",
    fields: [],
  },
  {
    id: 1,
    title: "Client Targeting",
    message: "Great! What kind of clients are you looking for?",
    fields: ['location', 'niche', 'filters'],
  },
  {
    id: 2,
    title: "Data Collection",
    message: 'What data would you like to collect from these leads?',
    fields: ['dataToCollect'],
  },
  {
    id: 3,
    title: "Lead API",
    message: "Now, let's connect your lead provider API.",
    fields: ['leadApiKey'],
  },
  {
    id: 4,
    title: "Email API",
    message: 'Now connect your email sending API.',
    fields: ['emailApiKey'],
  },
  {
    id: 5,
    title: "Email Template",
    message: 'Paste your email template below. Use {{name}} and {{company}} as placeholders.',
    fields: ['emailTemplate'],
  },
  {
    id: 6,
    title: "Scheduling",
    message: 'Set your daily email limit and sending time.',
    fields: ['dailyLimit', 'sendTime', 'timezone'],
  },
  {
    id: 7,
    title: "Summary",
    message: 'Perfect! Here is a summary of your configuration. Please review it.',
    fields: [],
  },
];

export function Chatbot({ onOnboardingComplete }: { onOnboardingComplete: (config: Config) => void }) {
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const form = useForm<Config>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      niche: '',
      filters: '',
      dataToCollect: ['emails'],
      leadApiKey: '',
      emailApiKey: '',
      emailTemplate: '',
      dailyLimit: 100,
      sendTime: '09:00 AM',
      timezone: 'PST',
    },
  });

  const config = form.getValues();
  const currentStepConfig = steps[currentStep];

  const handleNextStep = async () => {
    const fieldsToValidate = steps[currentStep].fields as FieldName<Config>[];
    const isValid = await form.trigger(fieldsToValidate);

    if (isValid) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };
  
  const handleConnectApis = async () => {
    setIsProcessing(true);
    toast({
      title: 'AI is analyzing your configuration...',
      description: 'Please wait a moment.',
    });
  
    const finalConfig = form.getValues();
    const conversationState = `
      - Client Location: ${finalConfig.location}
      - Client Niche: ${finalConfig.niche}
      - Additional Filters: ${finalConfig.filters || 'None'}
      - Data to collect: ${finalConfig.dataToCollect?.join(', ')}
      - Lead API Key: [provided]
      - Email API Key: [provided]
      - Email Template: [provided]
      - Daily Limit: ${finalConfig.dailyLimit}
      - Send Time: ${finalConfig.sendTime}
      - Timezone: ${finalConfig.timezone}
    `;
  
    try {
      const result = await workflowInitiation({ conversationState });
      if (result.shouldConnectApis) {
        toast({
          title: '✅ Analysis Complete!',
          description: 'Your workflow is ready. Loading your dashboard...',
        });
        setTimeout(() => {
          onOnboardingComplete(finalConfig);
        }, 1500);
      } else {
        toast({
          title: '⚠️ More Info Needed',
          description: result.reason,
          variant: 'destructive',
        });
        setIsProcessing(false);
      }
    } catch (error) {
      toast({
        title: 'An error occurred',
        description: 'Could not process the workflow request.',
        variant: 'destructive',
      });
      setIsProcessing(false);
    }
  };

  const renderFormFields = () => {
    switch(currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <FormField name="location" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Location</FormLabel><FormControl><Input placeholder="e.g., California, USA" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="niche" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Niche / Industry</FormLabel><FormControl><Input placeholder="e.g., Roofing companies, SaaS startups" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <FormField name="filters" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Additional filters (optional)</FormLabel><FormControl><Textarea placeholder="e.g., companies with over 50 employees" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
          </div>
        );
      case 2:
        return (
          <FormField name="dataToCollect" control={form.control} render={() => (
            <FormItem>
              {dataToCollectItems.map(item => (
                <FormField key={item.id} name="dataToCollect" control={form.control} render={({ field }) => (
                  <FormItem className="flex flex-row items-center space-x-3 space-y-0 rounded-md border p-4 hover:bg-accent has-[[data-state=checked]]:bg-muted">
                    <FormControl>
                      <Checkbox
                        checked={field.value.includes(item.id)}
                        onCheckedChange={checked => {
                          const newValue = checked ? [...field.value, item.id] : field.value.filter(v => v !== item.id);
                          field.onChange(newValue);
                        }}
                      />
                    </FormControl>
                    <FormLabel className="font-normal w-full cursor-pointer">{item.label}</FormLabel>
                  </FormItem>
                )} />
              ))}
              <FormMessage />
            </FormItem>
          )} />
        );
      case 3:
        return (
          <FormField name="leadApiKey" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Lead API Key</FormLabel><FormControl><Input type="password" placeholder="Paste your Lead API key here" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        );
      case 4:
        return (
          <FormField name="emailApiKey" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Email API Key</FormLabel><FormControl><Input type="password" placeholder="Paste your Email API key here" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
        );
      case 5:
        return (
          <FormField name="emailTemplate" control={form.control} render={({ field }) => (
            <FormItem>
              <FormLabel>Email Template</FormLabel>
              <FormControl><Textarea placeholder="Hi {{name}}, I noticed you work at {{company}}..." rows={8} className="font-mono text-sm" {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )} />
        );
      case 6:
        return (
          <div className="space-y-4">
             <FormField name="dailyLimit" control={form.control} render={({ field }) => (
              <FormItem><FormLabel>Daily email limit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>
            )} />
            <div className="grid grid-cols-2 gap-4">
              <FormField name="sendTime" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Send time</FormLabel><FormControl><Input placeholder="09:00 AM" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField name="timezone" control={form.control} render={({ field }) => (
                <FormItem><FormLabel>Timezone</FormLabel><FormControl><Input placeholder="PST" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
          </div>
        );
      default: return null;
    }
  };

  const renderSummary = () => (
    <Card className="animate-message-in">
      <CardHeader>
        <CardTitle className="font-headline">Configuration Summary</CardTitle>
        <CardDescription>Please review your settings before we proceed.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="flex justify-between"><span className="text-muted-foreground">Location</span><span className="font-medium text-right">{config.location}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Niche</span><span className="font-medium text-right">{config.niche}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Data to Collect</span><span className="font-medium text-right">{config.dataToCollect.map(id => dataToCollectItems.find(item => item.id === id)?.label).join(', ')}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Lead API</span><span className="font-medium text-right">**********</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Email API</span><span className="font-medium text-right">**********</span></div>
        <Separator />
        <div><p className="text-muted-foreground mb-1">Email Template</p><p className="font-medium rounded-md border bg-muted p-2 whitespace-pre-wrap text-xs">{config.emailTemplate}</p></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Schedule</span><span className="font-medium text-right">{config.dailyLimit} emails/day at {config.sendTime} {config.timezone}</span></div>
      </CardContent>
    </Card>
  );

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-2xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">{currentStepConfig.title}</CardTitle>
        <Progress value={((currentStep + 1) / steps.length) * 100} className="mt-2" />
        <CardDescription className="pt-2">Step {currentStep + 1} of {steps.length}</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form>
          <CardContent className="min-h-[40vh]">
            <div className="flex items-start gap-4 animate-message-in">
              <Avatar className="h-8 w-8 hidden sm:flex"><AvatarFallback><Bot className="h-4 w-4 text-primary-foreground" /></AvatarFallback></Avatar>
              <div className="space-y-4 flex-1">
                <p className="bg-muted rounded-lg px-4 py-3 rounded-bl-none max-w-full">{currentStepConfig.message}</p>
                <div className="p-1">
                {currentStep > 0 && currentStep < 7 && renderFormFields()}
                {currentStep === 7 && renderSummary()}
                </div>
              </div>
            </div>
          </CardContent>
          <Separator />
          <CardFooter className="flex justify-between p-4">
            <div>
              {currentStep > 0 && (
                <Button type="button" variant="ghost" onClick={handlePrevStep}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous Step
                </Button>
              )}
            </div>
            <div>
              {currentStep === 0 && <Button type="button" onClick={handleNextStep}>Start Setup</Button>}
              {currentStep > 0 && currentStep < steps.length - 1 && <Button type="button" onClick={handleNextStep}>Next Step</Button>}
              {currentStep === steps.length - 1 && (
                 <Button onClick={handleConnectApis} disabled={isProcessing}>
                  {isProcessing ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  {isProcessing ? 'Analyzing...' : 'Confirm & Automate'}
                </Button>
              )}
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
