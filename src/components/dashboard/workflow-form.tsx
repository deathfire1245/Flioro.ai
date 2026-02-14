'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { workflowSchema } from '@/lib/schemas/workflow-schema';
import type { WithId } from '@/firebase';

const dataToCollectItems = [
  { id: 'emails', label: 'Emails' },
  { id: 'websites', label: 'Websites' },
  { id: 'phones', label: 'Phone Numbers' },
];

type Workflow = z.infer<typeof workflowSchema>;

interface WorkflowFormProps {
  workflow?: WithId<Workflow>;
  onSave: (data: Workflow) => Promise<void>;
  children: React.ReactNode;
}

export function WorkflowForm({ workflow, onSave, children }: WorkflowFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const form = useForm<Workflow>({
    resolver: zodResolver(workflowSchema),
    defaultValues: workflow || {
      niche: '',
      location: '',
      dataToCollect: ['emails'],
      emailTemplate: 'Hi {{name}},\n\nI saw you work at {{company}} and...\n\nBest,',
      dailyLimit: 50,
      sendTime: '09:00',
      timezone: 'America/Los_Angeles',
    },
  });

  const { isSubmitting } = form.formState;

  const handleSubmit = async (data: Workflow) => {
    await onSave(data);
    form.reset();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{workflow ? 'Edit Workflow' : 'Create New Workflow'}</DialogTitle>
          <DialogDescription>
            {workflow ? 'Update the details of your workflow.' : 'Set up a new automated workflow from scratch.'}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6 max-h-[60vh] overflow-y-auto pr-6 pl-1">
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="niche"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Niche / Industry</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., SaaS Startups" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., New York" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            
            <FormField
              name="dataToCollect"
              control={form.control}
              render={() => (
                <FormItem>
                  <FormLabel>Data to Collect</FormLabel>
                  <div className="flex gap-4 pt-2">
                  {dataToCollectItems.map(item => (
                    <FormField key={item.id} name="dataToCollect" control={form.control} render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value?.includes(item.id)}
                            onCheckedChange={checked => {
                              return checked
                                ? field.onChange([...field.value, item.id])
                                : field.onChange(
                                    field.value?.filter(
                                      (value) => value !== item.id
                                    )
                                  )
                            }}
                          />
                        </FormControl>
                        <FormLabel className="font-normal">{item.label}</FormLabel>
                      </FormItem>
                    )} />
                  ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="emailTemplate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Template</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Use {{name}} and {{company}} as placeholders." rows={6} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="dailyLimit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Daily Limit</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sendTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Send Time</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="timezone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Timezone</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., America/New_York" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter className="pt-4 pr-1">
                <DialogClose asChild>
                    <Button type="button" variant="ghost">Cancel</Button>
                </DialogClose>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {workflow ? 'Save Changes' : 'Create Workflow'}
                </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
