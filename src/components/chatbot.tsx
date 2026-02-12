'use client';

import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Bot, Check, Loader, Send, User, Sparkles } from 'lucide-react';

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
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';

type Message = {
  id: string;
  sender: 'bot' | 'user';
  content: React.ReactNode;
  isInput?: boolean;
};

export type Config = {
  clientType?: string;
  dataToCollect: string[];
  leadApi?: string;
  emailApi?: string;
  emailTemplate?: string;
  dailyLimit?: string;
};

const dataToCollectItems = [
  { id: 'emails', label: 'Emails' },
  { id: 'websites', label: 'Websites' },
  { id: 'phones', label: 'Phone Numbers' },
];

const steps = [
  { id: 0, message: "Welcome to Flioro! I'll help you set up your automated lead generation. Shall we begin?", inputType: 'buttons', options: ['Yes, let\'s start'] },
  { id: 1, message: "Great! What kind of clients or services are you looking for? (e.g., 'Roofing companies in California', 'Startups with recent funding')", inputType: 'text', configKey: 'clientType', zodSchema: z.string().min(3, "Please describe the clients you're looking for.") },
  { id: 2, message: 'Understood. What data do you want to collect from these leads?', inputType: 'checkbox', configKey: 'dataToCollect', zodSchema: z.array(z.string()).refine((value) => value.some((item) => item), { message: 'You have to select at least one item.' }) },
  { id: 3, message: 'Now, let\'s connect your tools. Which lead API do you use? (e.g., Apollo.io, ZoomInfo). You can enter a placeholder for now.', inputType: 'text', configKey: 'leadApi', zodSchema: z.string().min(2, "Please enter your lead API provider.") },
  { id: 4, message: 'And which email API will you use for sending? (e.g., SendGrid, Mailgun). A placeholder is fine.', inputType: 'text', configKey: 'emailApi', zodSchema: z.string().min(2, "Please enter your email API provider.") },
  { id: 5, message: 'Please paste your email template here. Use {{name}} and {{company}} as placeholders.', inputType: 'textarea', configKey: 'emailTemplate', zodSchema: z.string().min(10, "Your email template seems a bit short.") },
  { id: 6, message: 'Finally, what is your daily email limit and at what time should we send them? (e.g., "100 emails per day at 9 AM PST")', inputType: 'text', configKey: 'dailyLimit', zodSchema: z.string().min(5, "Please specify a limit and time.") },
  { id: 7, message: 'Perfect! Here is a summary of your configuration. Please review it.', inputType: 'summary' },
];

const textFormSchema = z.object({ value: z.string() });
const checkboxFormSchema = z.object({ items: z.array(z.string()) });

export function Chatbot({ onOnboardingComplete }: { onOnboardingComplete: (config: Config) => void }) {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([]);
  const [step, setStep] = useState(0);
  const [config, setConfig] = useState<Config>({ dataToCollect: [] });
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const currentStepConfig = steps[step];
  const schema = currentStepConfig?.inputType === 'checkbox' ? checkboxFormSchema.extend({ items: currentStepConfig.zodSchema || z.array(z.string()) }) : textFormSchema.extend({ value: currentStepConfig.zodSchema || z.string() });
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: currentStepConfig?.inputType === 'checkbox' ? { items: config.dataToCollect || [] } : { value: '' },
  });


  useEffect(() => {
    if (messages.length === 0) {
      addBotMessage(steps[0].message, true);
    }
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const addMessage = (sender: 'bot' | 'user', content: React.ReactNode, isInput = false) => {
    setMessages(prev => [...prev.filter(m => !m.isInput), { id: Date.now().toString(), sender, content, isInput }]);
  };

  const addBotMessage = (content: React.ReactNode, isInput = false) => {
    setIsTyping(true);
    setTimeout(() => {
      addMessage('bot', content, isInput);
      setIsTyping(false);
    }, 700);
  };

  const handleNextStep = (key: keyof Config, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    const nextStep = step + 1;
    if (nextStep < steps.length) {
      setStep(nextStep);
      const nextStepConfig = steps[nextStep];
      addBotMessage(nextStepConfig.message, true);
       // Reset form with new defaults/schema for the next step
       const schema = nextStepConfig?.inputType === 'checkbox' ? checkboxFormSchema.extend({ items: nextStepConfig.zodSchema || z.array(z.string()) }) : textFormSchema.extend({ value: nextStepConfig.zodSchema || z.string() });
       form.reset(
        nextStepConfig?.inputType === 'checkbox' ? { items: newConfig.dataToCollect || [] } : { value: '' },
        {
          // @ts-ignore
          resolver: zodResolver(schema),
        }
      );
    }
  };
  
  const handleButtonSubmit = (value: string) => {
    addMessage('user', value);
    if(step === 0){
      const nextStep = step + 1;
      setStep(nextStep);
      addBotMessage(steps[nextStep].message, true);
    }
  };

  const handleFormSubmit = (values: { value: string } | { items: string[] }) => {
    const currentStepConfig = steps[step];
    if (!currentStepConfig) return;

    if ('value' in values) {
      addMessage('user', values.value);
      if (currentStepConfig.configKey) {
        handleNextStep(currentStepConfig.configKey as keyof Config, values.value);
      }
    } else if ('items' in values) {
      const selectedLabels = values.items.map(id => dataToCollectItems.find(item => item.id === id)?.label || '');
      addMessage('user', `Selected: ${selectedLabels.join(', ')}`);
      if (currentStepConfig.configKey) {
        handleNextStep(currentStepConfig.configKey as keyof Config, values.items);
      }
    }
  };

  const handleConnectApis = async () => {
    setIsProcessing(true);
    toast({
      title: 'AI is analyzing your configuration...',
      description: 'Please wait a moment.',
    });
  
    const conversationState = `
      - Client/Service Type: ${config.clientType}
      - Data to collect: ${config.dataToCollect?.join(', ')}
      - Lead API: ${config.leadApi}
      - Email API: ${config.emailApi}
      - Email Template: ${config.emailTemplate}
      - Daily Limit & Time: ${config.dailyLimit}
    `;
  
    try {
      const result = await workflowInitiation({ conversationState });
      if (result.shouldConnectApis) {
        toast({
          title: '✅ Analysis Complete!',
          description: 'Your workflow is ready. Loading your dashboard...',
        });
        setTimeout(() => {
          onOnboardingComplete(config);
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

  const renderInput = () => {
    const currentStepConfig = steps[step];
    if (!currentStepConfig || currentStepConfig.inputType === 'summary') return null;
  
    switch (currentStepConfig.inputType) {
      case 'buttons':
        return <div className="flex gap-2 p-4 animate-message-in">{currentStepConfig.options?.map(opt => <Button key={opt} onClick={() => handleButtonSubmit(opt)}>{opt}</Button>)}</div>;
      case 'text':
        return <Form {...form}><form onSubmit={form.handleSubmit(handleFormSubmit)}><FormField name="value" render={({ field }) => <FormItem className="relative"><FormControl><Input {...field} placeholder="Type your response..." className="pr-12" autoComplete="off" /></FormControl><Button type="submit" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"><Send className="h-4 w-4" /></Button></FormItem>} /></form></Form>;
      case 'textarea':
        return <Form {...form}><form onSubmit={form.handleSubmit(handleFormSubmit)}><FormField name="value" render={({ field }) => <FormItem><FormControl><Textarea {...field} placeholder="Your email template..." rows={5} /></FormControl><FormMessage /><Button type="submit" className="mt-2">Confirm Template</Button></FormItem>} /></form></Form>;
      case 'checkbox':
        return (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleFormSubmit)}>
            <FormField
              name="items"
              render={({ field }) => (
                <FormItem>
                  <div className="space-y-2">
                    {dataToCollectItems.map((item) => (
                      <FormField
                        key={item.id}
                        name="items"
                        render={() => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                               <FormControl>
                                <Checkbox
                                  checked={(field.value || []).includes(item.id)}
                                  onCheckedChange={(checked) => {
                                    const currentValues = Array.isArray(field.value) ? field.value : [];
                                    const newValues = checked
                                      ? [...currentValues, item.id]
                                      : currentValues.filter((value) => value !== item.id);
                                    field.onChange(newValues);
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item.label}
                              </FormLabel>
                            </FormItem>
                          )
                        }
                      />
                    ))}
                  </div>
                  <FormMessage />
                  <Button type="submit" className="mt-4">
                    Confirm Selection
                  </Button>
                </FormItem>
              )}
            />
            </form>
          </Form>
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
        <div className="flex justify-between"><span className="text-muted-foreground">Client/Service Type</span><span className="font-medium text-right">{config.clientType}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Data to Collect</span><span className="font-medium text-right">{config.dataToCollect.map(id => dataToCollectItems.find(item => item.id === id)?.label).join(', ')}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Lead API</span><span className="font-medium text-right">{config.leadApi}</span></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Email API</span><span className="font-medium text-right">{config.emailApi}</span></div>
        <Separator />
        <div><p className="text-muted-foreground mb-1">Email Template</p><p className="font-medium rounded-md border bg-muted p-2 whitespace-pre-wrap">{config.emailTemplate}</p></div>
        <Separator />
        <div className="flex justify-between"><span className="text-muted-foreground">Schedule</span><span className="font-medium text-right">{config.dailyLimit}</span></div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleConnectApis} className="w-full" disabled={isProcessing}>
          {isProcessing ? <Loader className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
          {isProcessing ? 'Analyzing...' : 'Confirm & Connect APIs'}
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl">
      <CardHeader className="text-center">
        <CardTitle className="font-headline text-2xl">Setup Your Automation</CardTitle>
        <Progress value={(step / (steps.length - 1)) * 100} className="mt-2" />
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[50vh] pr-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message) => (
              <div key={message.id} className={cn('flex items-end gap-2 animate-message-in', message.sender === 'user' ? 'justify-end' : 'justify-start')}>
                {message.sender === 'bot' && <Avatar className="h-8 w-8"><AvatarFallback><Bot className="h-4 w-4 text-primary-foreground" /></AvatarFallback></Avatar>}
                <div className={cn('max-w-md rounded-lg px-4 py-2', message.sender === 'user' ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-muted rounded-bl-none')}>
                  {message.isInput && steps[step].inputType === 'summary' ? renderSummary() : message.content}
                </div>
                {message.sender === 'user' && <Avatar className="h-8 w-8"><AvatarFallback><User className="h-4 w-4" /></AvatarFallback></Avatar>}
              </div>
            ))}
            {isTyping && <div className="flex items-end gap-2 justify-start animate-message-in"><Avatar className="h-8 w-8"><AvatarFallback><Bot className="h-4 w-4 text-primary-foreground" /></AvatarFallback></Avatar><div className="max-w-md rounded-lg px-4 py-3 bg-muted rounded-bl-none"><Loader className="h-4 w-4 animate-spin" /></div></div>}
          </div>
        </ScrollArea>
      </CardContent>
      <Separator />
      <div className="p-4">{!isTyping && messages[messages.length-1]?.isInput && renderInput()}</div>
    </Card>
  );
}
