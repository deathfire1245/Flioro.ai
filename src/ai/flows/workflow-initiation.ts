'use server';

/**
 * @fileOverview Monitors the user's progress in the setup conversation and triggers a notification when it's time to connect to the APIs.
 *
 * - workflowInitiation - A function that initiates the workflow and monitors progress.
 * - WorkflowInitiationInput - The input type for the workflowInitiation function.
 * - WorkflowInitiationOutput - The return type for the workflowInitiation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkflowInitiationInputSchema = z.object({
  conversationState: z
    .string()
    .describe('The current state of the conversation with the user.'),
  apiReadySignal: z.boolean().optional().describe("An optional signal that apis are ready.")
});
export type WorkflowInitiationInput = z.infer<typeof WorkflowInitiationInputSchema>;

const WorkflowInitiationOutputSchema = z.object({
  shouldConnectApis: z
    .boolean()
    .describe(
      'Indicates whether it is the appropriate time to connect to the APIs.'
    ),
  reason: z.string().describe('The reason why the APIs should be connected or not.'),
});
export type WorkflowInitiationOutput = z.infer<typeof WorkflowInitiationOutputSchema>;

export async function workflowInitiation(input: WorkflowInitiationInput): Promise<WorkflowInitiationOutput> {
  return workflowInitiationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'workflowInitiationPrompt',
  input: {schema: WorkflowInitiationInputSchema},
  output: {schema: WorkflowInitiationOutputSchema},
  prompt: `You are an AI assistant monitoring a guided setup workflow for a lead automation platform.

  Your task is to verify that the user has provided all necessary information to connect the lead and email APIs and start the workflow.

  Consider the following configuration data provided by the user:
  {{{conversationState}}}

  Based on this data, ensure that all of the following fields have been provided and are not empty/placeholders:
  - Client Location
  - Client Niche
  - Data to collect
  - Lead API Key
  - Email API Key
  - Email Template
  - Daily Limit
  - Send Time
  - Timezone

  If the user has provided all of the above information, then set shouldConnectApis to true and provide a reason. Otherwise, set shouldConnectApis to false and explain what information is still missing.

  If the apiReadySignal is true, then shouldConnectApis should also be true.
  `, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  }
});

const workflowInitiationFlow = ai.defineFlow(
  {
    name: 'workflowInitiationFlow',
    inputSchema: WorkflowInitiationInputSchema,
    outputSchema: WorkflowInitiationOutputSchema,
  },
  async input => {
    // If the optional apiReadySignal is passed and true, then skip the prompt and immediately return to connect APIs
    if (input.apiReadySignal) {
      return {
        shouldConnectApis: true,
        reason: 'API ready signal was manually triggered.'
      };
    }
    const {output} = await prompt(input);
    return output!;
  }
);
