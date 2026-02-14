import { z } from 'zod';

export const workflowSchema = z.object({
  niche: z.string().trim().min(1, { message: 'Niche cannot be empty.' }),
  location: z.string().trim().min(1, { message: 'Location cannot be empty.' }),
  dataToCollect: z.array(z.string()).nonempty({ message: 'You must select at least one data point to collect.' }),
  emailTemplate: z.string().trim().min(1, { message: 'Email template cannot be empty.' }),
  dailyLimit: z.coerce.number().int().positive({ message: 'Daily limit must be a positive number.' }),
  sendTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'Invalid time format. Use HH:mm.' }),
  timezone: z.string().trim().min(1, { message: 'Timezone cannot be empty.' }),
});

// For updates, all fields are optional, and status can be changed.
export const workflowUpdateSchema = workflowSchema.partial().extend({
    status: z.enum(['Active', 'Paused']).optional(),
});
