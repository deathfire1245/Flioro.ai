'use client';

import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { useUser, useFirestore, useCollection, WithId, useMemoFirebase } from '@/firebase';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MoreVertical, Pencil, Trash2, Play, Pause, ShieldCheck, Loader2 } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

import { useToast } from '@/hooks/use-toast';
import type { WorkflowData } from '@/lib/schemas/workflow-schema';
import { WorkflowForm } from '@/components/dashboard/workflow-form';
import type { z } from 'zod';
import { workflowSchema, workflowUpdateSchema } from '@/lib/schemas/workflow-schema';

type WorkflowDocument = WorkflowData & {
  status: 'Active' | 'Paused' | 'Error';
  createdAt: any;
};

export default function WorkflowsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();

  const workflowsQuery = useMemoFirebase(() => 
    user ? query(collection(db, 'users', user.uid, 'leadAutomationWorkflows'), orderBy('createdAt', 'desc')) : null
  , [db, user]);

  const { data: workflows, isLoading } = useCollection<WorkflowDocument>(workflowsQuery);

  const handleCreate = async (data: WorkflowData) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/workflows', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create workflow');
      }

      toast({
        title: 'Workflow Created!',
        description: 'Your new workflow has been saved. (Backend not implemented yet)',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error creating workflow',
        description: error.message,
      });
    }
  };

  const handleUpdate = async (workflowId: string, data: Partial<WorkflowData>) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/workflows/${workflowId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update workflow');
      }

      toast({
        title: 'Workflow Updated!',
        description: 'Your changes have been saved. (Backend not implemented yet)',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error updating workflow',
        description: error.message,
      });
    }
  };

  const handleDelete = async (workflowId: string) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/workflows/${workflowId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to delete workflow');
      }

      toast({
        title: 'Workflow Deleted',
        description: 'The workflow has been successfully deleted. (Backend not implemented yet)',
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error deleting workflow',
        description: error.message,
      });
    }
  };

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
            <WorkflowForm onSave={handleCreate}>
              <Button>Create Workflow</Button>
            </WorkflowForm>
          </CardContent>
        </Card>
        
        {isLoading && (
            <div className="flex items-center justify-center col-span-full md:col-span-2 p-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        )}

        {workflows && workflows.map((flow) => (
          <Card key={flow.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="truncate pr-2">{flow.niche} - {flow.location}</span>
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
                      {flow.dataToCollect.map(d => <Badge key={d} variant="outline">{d}</Badge>)}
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
                <WorkflowForm workflow={flow as WithId<WorkflowData>} onSave={async (data) => handleUpdate(flow.id, data)}>
                    <Button variant="outline"><Pencil className="mr-2 h-4 w-4" /> Edit</Button>
                </WorkflowForm>
              
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                      {flow.status === 'Active' ? (
                          <DropdownMenuItem onSelect={() => handleUpdate(flow.id, { status: 'Paused' })}>
                            <Pause className="mr-2 h-4 w-4" />Pause
                          </DropdownMenuItem>
                      ) : (
                          <DropdownMenuItem onSelect={() => handleUpdate(flow.id, { status: 'Active' })}>
                            <Play className="mr-2 h-4 w-4" />Resume
                          </DropdownMenuItem>
                      )}
                      
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                           <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                           </DropdownMenuItem>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This action cannot be undone. This will permanently delete your workflow.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDelete(flow.id)}>Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                  </DropdownMenuContent>
              </DropdownMenu>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
