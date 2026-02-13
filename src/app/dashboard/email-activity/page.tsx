import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';

  const batchRuns = [
    { 
      workflowTitle: 'Roofing Companies - California', 
      time: 'Today at 9:00 AM PST', 
      emailsSent: 27, 
      tokensDeducted: 9 
    },
    { 
      workflowTitle: 'SaaS Startups - New York', 
      time: 'Yesterday at 10:30 AM EST', 
      emailsSent: 0, 
      tokensDeducted: 0
    },
     { 
      workflowTitle: 'Roofing Companies - California', 
      time: 'Yesterday at 9:00 AM PST', 
      emailsSent: 24, 
      tokensDeducted: 8
    },
  ];

  export default function EmailActivityPage() {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Email Activity</h1>
          <p className="text-muted-foreground">Track your daily batch email runs.</p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Batch Run Log</CardTitle>
                <CardDescription>A list of recent automated email batches.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {batchRuns.map((run, index) => (
                        <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border rounded-lg gap-4">
                            <div>
                                <p className="font-semibold">{run.workflowTitle}</p>
                                <p className="text-sm text-muted-foreground">{run.time}</p>
                            </div>
                            <div className="flex items-center gap-6 text-sm">
                                <div className="text-center">
                                    <p className="font-bold text-lg">{run.emailsSent}</p>
                                    <p className="text-muted-foreground">Emails Sent</p>
                                </div>
                                <div className="text-center">
                                    <p className="font-bold text-lg">{run.tokensDeducted}</p>
                                    <p className="text-muted-foreground">Tokens Used</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    );
  }
