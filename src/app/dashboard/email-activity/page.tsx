import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
  import { Badge } from '@/components/ui/badge';
  import { Button } from '@/components/ui/button';

  const activities = [
    { name: 'John Doe', status: 'Delivered', time: '2 minutes ago' },
    { name: 'Lisa Ray', status: 'Scheduled', time: 'in 3 hours' },
    { name: 'Mark Cuban', status: 'Failed', time: '1 hour ago' },
    { name: 'Sam Wilson', status: 'Delivered', time: '5 hours ago' },
  ];

  export default function EmailActivityPage() {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email Activity</h1>
          <p className="text-muted-foreground">Track the status of your outreach emails.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Activity Log</CardTitle>
                <CardDescription>A list of recent email events.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((activity, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                            <p>
                                Email {activity.status === 'Scheduled' ? 'to' : ''} <strong>{activity.name}</strong> was {activity.status.toLowerCase()}.
                            </p>
                            <div className="flex items-center gap-4">
                               <span className="text-sm text-muted-foreground">{activity.time}</span>
                               <Badge variant={
                                   activity.status === 'Delivered' ? 'default' :
                                   activity.status === 'Scheduled' ? 'secondary' : 'destructive'
                               }>{activity.status}</Badge>
                               <Button variant="outline" size="sm">View Template</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }
