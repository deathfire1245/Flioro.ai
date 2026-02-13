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
                  <CardDescription>How tokens are consumed by your workflows.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="p-4 border rounded-lg bg-muted/50">
                      <h4 className="font-semibold mb-2">Token Logic</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                          <li>1 Token = 3 Emails</li>
                          <li>Tokens are deducted in full-token increments after each daily batch run.</li>
                          <li>Example: If a workflow sends 8 emails, it will cost 3 tokens.</li>
                      </ul>
                  </div>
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
              </CardContent>
          </Card>
           <Card>
              <CardHeader>
                  <CardTitle>Manage Subscription</CardTitle>
                  <CardDescription>Upgrade your plan or purchase more tokens.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                  <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">Current Plan</p>
                      <p className="text-2xl font-bold">Pro Plan</p>
                  </div>
                  <Button size="lg"><CreditCard className="mr-2 h-4 w-4" /> Manage Subscription</Button>
                  <Button size="lg" variant="outline"><Sparkles className="mr-2 h-4 w-4" /> Buy More Tokens</Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
