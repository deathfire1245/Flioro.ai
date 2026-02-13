import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MoreVertical, Pencil, Trash2, Play, Pause, ShieldCheck } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const workflows = [
  {
    title: 'Roofing Companies - California',
    niche: 'Roofing Companies',
    location: 'California',
    data: ['Emails', 'Website'],
    dailyLimit: 27,
    status: 'Active',
    sendTime: '09:00',
    timezone: 'PST',
  },
  {
    title: 'SaaS Startups - New York',
    niche: 'SaaS Startups',
    location: 'New York',
    data: ['Emails', 'Phone'],
    dailyLimit: 50,
    status: 'Paused',
    sendTime: '10:30',
    timezone: 'EST',
  },
];

export default function WorkflowsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Workflows</h1>
        <p className="text-muted-foreground">Manage your automated lead generation workflows. Each workflow runs once daily.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="flex flex-col">
              <CardHeader>
                  <CardTitle>Create New Workflow</CardTitle>
                  <CardDescription>Set up a new automated workflow from scratch.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center">
                  <Button>Create Workflow</Button>
              </CardContent>
          </Card>
        {workflows.map((flow) => (
          <Card key={flow.title} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{flow.title}</span>
                <Badge variant={flow.status === 'Active' ? 'default' : 'secondary'}>{flow.status}</Badge>
              </CardTitle>
              <CardDescription>
                {flow.niche} in {flow.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
               <div>
                  <h4 className="text-sm font-semibold mb-2">Data to Collect</h4>
                  <div className="flex flex-wrap gap-2">
                      {flow.data.map(d => <Badge key={d} variant="outline">{d}</Badge>)}
                  </div>
               </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <h4 className="text-sm font-semibold">Daily Limit</h4>
                        <p className="text-muted-foreground">{flow.dailyLimit} emails</p>
                    </div>
                    <div>
                        <h4 className="text-sm font-semibold">Send Time</h4>
                        <p className="text-muted-foreground">{flow.sendTime} {flow.timezone}</p>
                    </div>
                </div>
               <div>
                  <h4 className="text-sm font-semibold">Token Usage</h4>
                  <p className="text-muted-foreground">Max {Math.ceil(flow.dailyLimit / 3)} tokens per run</p>
               </div>
               <div className="flex items-center gap-2 text-sm text-muted-foreground border-t pt-4">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  <span>Duplicate protection enabled</span>
               </div>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
                <Button variant="outline"><Pencil className="mr-2 h-4 w-4" /> Edit</Button>
              
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                      {flow.status === 'Active' ? (
                          <DropdownMenuItem><Pause className="mr-2 h-4 w-4" />Pause</DropdownMenuItem>
                      ) : (
                          <DropdownMenuItem><Play className="mr-2 h-4 w-4" />Resume</DropdownMenuItem>
                      )}
                      <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                      </DropdownMenuItem>
                  </DropdownMenuContent>
              </DropdownMenu>

            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
