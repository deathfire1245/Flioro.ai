import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, CreditCard } from 'lucide-react';

export default function TokensBillingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Tokens & Billing</h1>
        <p className="text-muted-foreground">Manage your tokens and subscription plan.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
          <Card>
              <CardHeader>
                  <CardTitle>Token Usage</CardTitle>
                  <CardDescription>1 Token = 3 Emails</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                          <p className="text-sm text-muted-foreground">Tokens Remaining</p>
                          <p className="text-3xl font-bold">180</p>
                      </div>
                      <Sparkles className="h-8 w-8 text-muted-foreground" />
                  </div>
                   <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                          <p className="text-sm text-muted-foreground">Tokens Used This Month</p>
                          <p className="text-3xl font-bold">1,820</p>
                      </div>
                  </div>
                   <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                          <p className="text-sm text-muted-foreground">Daily Email Limit</p>
                          <p className="text-3xl font-bold">50</p>
                      </div>
                  </div>
              </CardContent>
          </Card>
           <Card>
              <CardHeader>
                  <CardTitle>Manage Subscription</CardTitle>
                  <CardDescription>Upgrade your plan or purchase more tokens.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                  <Button size="lg"><CreditCard className="mr-2 h-4 w-4" /> Upgrade Subscription</Button>
                  <Button size="lg" variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Buy More Tokens</Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
