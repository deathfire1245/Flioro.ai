'use client';

import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  Firestore,
} from 'firebase/firestore';
import { workflowSchema, workflowUpdateSchema } from '@/lib/schemas/workflow-schema';
import type { z } from 'zod';

export type WorkflowData = z.infer<typeof workflowSchema>;
export type WorkflowUpdateData = z.infer<typeof workflowUpdateSchema>;

/**
 * Creates a new workflow document in Firestore for a specific user.
 * Performs validation before writing.
 */
export async function createWorkflow(db: Firestore, userId: string, data: WorkflowData) {
  // 1. Validate data against the schema
  const validation = workflowSchema.safeParse(data);
  if (!validation.success) {
    throw new Error(validation.error.errors.map((e) => e.message).join(', '));
  }

  // 2. Construct the document with server-side values and defaults
  const newWorkflow = {
    ...validation.data, // Use validated and sanitized data
    userId: userId, // Ensure ownership
    status: 'Paused', // Default status
    lastRunTimestamp: null,
    lastRunStatus: null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  // 3. Add the document to the user's subcollection
  const workflowsColRef = collection(db, 'users', userId, 'leadAutomationWorkflows');
  return await addDoc(workflowsColRef, newWorkflow);
}

/**
 * Updates an existing workflow document.
 */
export async function updateWorkflow(db: Firestore, userId: string, workflowId: string, data: WorkflowUpdateData) {
  // 1. Validate the incoming data
  const validation = workflowUpdateSchema.safeParse(data);
   if (!validation.success) {
    throw new Error(validation.error.errors.map((e) => e.message).join(', '));
  }

  // 2. Construct the final update object, ensuring no protected fields are passed
  const updateData = {
    ...validation.data,
    updatedAt: serverTimestamp(),
  };

  // 3. Update the document
  const workflowDocRef = doc(db, 'users', userId, 'leadAutomationWorkflows', workflowId);
  return await updateDoc(workflowDocRef, updateData);
}

/**
 * Deletes a workflow document.
 */
export async function deleteWorkflow(db: Firestore, userId: string, workflowId: string) {
  const workflowDocRef = doc(db, 'users', userId, 'leadAutomationWorkflows', workflowId);
  return await deleteDoc(workflowDocRef);
}
