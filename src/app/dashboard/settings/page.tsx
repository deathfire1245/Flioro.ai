'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your application settings.</p>
      </div>
      <div className="grid gap-6">
          <Card>
              <CardHeader>
                  <CardTitle>General</CardTitle>
                  <CardDescription>Manage general application settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select defaultValue="pst">
                          <SelectTrigger id="timezone" className="w-[280px]">
                              <SelectValue placeholder="Select a timezone" />
                          </SelectTrigger>
                          <SelectContent>
                              <SelectItem value="pst">Pacific Standard Time (PST)</SelectItem>
                              <SelectItem value="mst">Mountain Standard Time (MST)</SelectItem>
                              <SelectItem value="cst">Central Standard Time (CST)</SelectItem>
                              <SelectItem value="est">Eastern Standard Time (EST)</SelectItem>
                          </SelectContent>
                      </Select>
                  </div>
                  <div className="flex items-center justify-between">
                      <Label>Edit Email Template</Label>
                      <Button variant="outline">Open Editor</Button>
                  </div>
              </CardContent>
          </Card>
          <Card>
              <CardHeader>
                  <CardTitle>Automation Control</CardTitle>
                  <CardDescription>Control the master automation switch.</CardDescription>
              </CardHeader>
              <CardContent>
                  <div className="flex items-center justify-between">
                      <div>
                          <Label>Pause All Automation</Label>
                          <p className="text-sm text-muted-foreground">This will stop all workflows from running.</p>
                      </div>
                      <Switch />
                  </div>
              </CardContent>
          </Card>
          <Card className="border-destructive">
              <CardHeader>
                  <CardTitle className="text-destructive">Danger Zone</CardTitle>
                  <CardDescription>These actions are irreversible.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                  <Label>Delete Account</Label>
                  <Button variant="destructive">Delete My Account</Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
