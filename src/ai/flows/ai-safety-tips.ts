// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview An AI agent that provides safety tips for classified ads.
 *
 * - getAiSafetyTip - A function that returns a safety tip.
 * - AiSafetyTipInput - The input type for the getAiSafetyTip function.
 * - AiSafetyTipOutput - The return type for the getAiSafetyTip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSafetyTipInputSchema = z.object({
  itemCategory: z
    .string()
    .describe('The category of the item being viewed or sold.'),
});
export type AiSafetyTipInput = z.infer<typeof AiSafetyTipInputSchema>;

const AiSafetyTipOutputSchema = z.object({
  safetyTip: z.string().describe('A safety tip relevant to the item.'),
});
export type AiSafetyTipOutput = z.infer<typeof AiSafetyTipOutputSchema>;

export async function getAiSafetyTip(input: AiSafetyTipInput): Promise<AiSafetyTipOutput> {
  return aiSafetyTipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSafetyTipPrompt',
  input: {schema: AiSafetyTipInputSchema},
  output: {schema: AiSafetyTipOutputSchema},
  prompt: `You are an AI assistant that provides safety tips for online classifieds.

  Provide a safety tip relevant to the item category: {{{itemCategory}}}. The safety tip should be concise and actionable.
  The safety tip should be no more than 50 words.
  If the category is not something you can provide a specific safety tip for, provide a general safety tip for online classifieds.
  Always remind users to meet in a public place and never share personal financial details.
  The user should not be able to tell it was written by an AI.
  `,
});

const aiSafetyTipFlow = ai.defineFlow(
  {
    name: 'aiSafetyTipFlow',
    inputSchema: AiSafetyTipInputSchema,
    outputSchema: AiSafetyTipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
