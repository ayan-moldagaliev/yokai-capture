import { z } from 'zod';

export const ThreatLevelSchema = z.enum(['Low', 'Medium', 'High', 'Critical']);

export const SpiritStatusSchema = z.enum(['Active', 'Captured']);

export const SpiritSchema = z.object({
  id: z.string(),
  name: z.string(),
  threatLevel: ThreatLevelSchema,
  location: z.string(),
  status: SpiritStatusSchema,
});

export const SpiritsArraySchema = z.array(SpiritSchema);

export const SSEMessageSchema = z.object({
  type: z.literal('threat_update'),
  spiritId: z.string(),
  newThreatLevel: ThreatLevelSchema,
});

export const CaptureResponseSchema = z.object({
  success: z.boolean(),
  message: z.string().optional(),
  spirit: SpiritSchema.optional(),
});
