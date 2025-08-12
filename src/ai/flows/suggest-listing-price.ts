'use server';

/**
 * @fileOverview AI flow to suggest a price range for a listing based on its title, category, and description.
 *
 * - suggestListingPrice - A function that handles the price suggestion process.
 * - SuggestListingPriceInput - The input type for the suggestListingPrice function.
 * - SuggestListingPriceOutput - The return type for the suggestListingPrice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestListingPriceInputSchema = z.object({
  title: z.string().describe('The title of the listing.'),
  category: z.string().describe('The category of the listing.'),
  description: z.string().describe('The description of the listing.'),
});
export type SuggestListingPriceInput = z.infer<typeof SuggestListingPriceInputSchema>;

const SuggestListingPriceOutputSchema = z.object({
  suggestedPriceRange: z.string().describe('The suggested price range for the listing.'),
});
export type SuggestListingPriceOutput = z.infer<typeof SuggestListingPriceOutputSchema>;

export async function suggestListingPrice(input: SuggestListingPriceInput): Promise<SuggestListingPriceOutput> {
  return suggestListingPriceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestListingPricePrompt',
  input: {schema: SuggestListingPriceInputSchema},
  output: {schema: SuggestListingPriceOutputSchema},
  prompt: `You are an expert in pricing items for online classifieds marketplaces.

Based on the title, category, and description of the item, suggest a price range that is competitive and likely to result in a quick sale.

Title: {{{title}}}
Category: {{{category}}}
Description: {{{description}}}

Respond with just a price range in the format "$X - $Y".  Be sure to include the dollar sign.
`,
});

const suggestListingPriceFlow = ai.defineFlow(
  {
    name: 'suggestListingPriceFlow',
    inputSchema: SuggestListingPriceInputSchema,
    outputSchema: SuggestListingPriceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
