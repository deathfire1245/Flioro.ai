'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { BarChart, Mail, Sparkles, UsersRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { type Config } from '@/components/chatbot';

const settingsSchema = z.object({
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

const recentActivities = [
    { id: 1, task: 'Collected 50 leads for "Roofing companies"', status: 'Completed', time: '2 mins ago' },
    { id: 2, task: 'Sent 100 outreach emails', status: 'Completed', time: '5 mins ago' },
    { id: 3, task: 'AI Workflow initiated', status: 'In Progress', time: '1 hour ago' },
    { id: 4, task: 'Updated Email API key', status: 'Completed', time: '3 hours ago' },
];

export function MainDashboard({ initialConfig }: { initialConfig: Config }) {
  const { toast } = useToast();
  const form = useForm<Config>({
    resolver: zodResolver(settingsSchema),
    defaultValues: initialConfig,
  });

  function onSettingsSubmit(data: Config) {
    console.log(data);
    toast({
      title: '✅ Settings Saved',
      description: 'Your automation configuration has been updated.',
    });
  }

  return (
    <Tabs defaultValue="overview" className="space-y-4">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>

      {/* Overview Tab */}
      <TabsContent value="overview" className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tokens Remaining</CardTitle>
              <Sparkles className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,732</div>
              <p className="text-xs text-muted-foreground">out of 2,000 this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Leads Collected</CardTitle>
              <UsersRound className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+235</div>
              <p className="text-xs text-muted-foreground">+12 since last hour</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Emails Sent</CardTitle>
              <Mail className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+150</div>
              <p className="text-xs text-muted-foreground">today out of 500 daily limit</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Open Rate</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">27.8%</div>
              <p className="text-xs text-muted-foreground">+2.1% from last week</p>
            </CardContent>
          </Card>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>A log of your automated tasks.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentActivities.map(activity => (
                    <TableRow key={activity.id}>
                        <TableCell className="font-medium">{activity.task}</TableCell>
                        <TableCell>{activity.status}</TableCell>
                        <TableCell className="text-muted-foreground">{activity.time}</TableCell>
                    </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      {/* Settings Tab */}
      <TabsContent value="settings">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSettingsSubmit)} className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Workflow Settings</CardTitle>
                <CardDescription>Update your lead generation and outreach configuration.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., California, USA" {...field} />
                      </FormControl>
                      <FormDescription>The target location for your leads.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="niche"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Niche / Industry</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Roofing companies, SaaS startups" {...field} />
                      </FormControl>
                      <FormDescription>The target industry for your leads.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="filters"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Filters (optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., companies with over 50 employees" {...field} />
                      </FormControl>
                      <FormDescription>Any other criteria to filter leads.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="dataToCollect"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel>Data to Collect</FormLabel>
                            <FormDescription>
                                Select the data points you want to collect from leads.
                            </FormDescription>
                        </div>
                        <div className="space-y-2">
                        {dataToCollectItems.map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="dataToCollect"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== item.id
                                                )
                                            )
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                        {item.label}
                                    </FormLabel>
                                </FormItem>
                                )
                            }}
                            />
                        ))}
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="leadApiKey"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Lead API Key</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••••••••••" {...field} />
                        </FormControl>
                        <FormDescription>Your lead generation service provider.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="emailApiKey"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email API Key</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="••••••••••••••••" {...field} />
                        </FormControl>
                        <FormDescription>Your email sending service provider.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                  control={form.control}
                  name="emailTemplate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Template</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Use {{name}} and {{company}} as placeholders." rows={7} {...field} />
                      </FormControl>
                      <FormDescription>The email copy for your outreach campaigns.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormField
                    control={form.control}
                    name="dailyLimit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Daily Email Limit</FormLabel>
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
                          <Input placeholder="e.g., 09:00 AM" {...field} />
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
                          <Input placeholder="e.g., PST" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                 </div>
              </CardContent>
              <CardFooter>
                <Button type="submit">Save Changes</Button>
              </CardFooter>
            </Card>
          </form>
        </Form>
      </TabsContent>
    </Tabs>
  );
}
