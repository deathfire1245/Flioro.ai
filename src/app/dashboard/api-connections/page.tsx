import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, RefreshCw, TestTube2 } from 'lucide-react';

export default function ApiConnectionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">API Connections</h1>
        <p className="text-muted-foreground">Manage your third-party API keys.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
          <Card>
              <CardHeader>
                  <CardTitle>Lead API</CardTitle>
                  <CardDescription>Your provider for lead collection.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                          <p>Status:</p>
                      </div>
                      <Badge>Connected</Badge>
                  </div>
                  <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">API Key</p>
                      <p className="font-mono text-lg">••••••••••••••••ABCD</p>
                  </div>
                  <div className="flex gap-4">
                      <Button className="w-full"><RefreshCw className="mr-2 h-4 w-4" /> Replace API Key</Button>
                      <Button className="w-full" variant="outline"><TestTube2 className="mr-2 h-4 w-4" /> Test Connection</Button>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader>
                  <CardTitle>Email API</CardTitle>
                  <CardDescription>Your provider for email outreach.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                          <p>Status:</p>
                      </div>
                      <Badge>Connected</Badge>
                  </div>
                  <div className="p-4 border rounded-lg">
                      <p className="text-sm text-muted-foreground">API Key</p>
                      <p className="font-mono text-lg">••••••••••••••••WXYZ</p>
                  </div>
                  <div className="flex gap-4">
                      <Button className="w-full"><RefreshCw className="mr-2 h-4 w-4" /> Replace API Key</Button>
                      <Button className="w-full" variant="outline"><TestTube2 className="mr-2 h-4 w-4" /> Test Connection</Button>
                  </div>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
