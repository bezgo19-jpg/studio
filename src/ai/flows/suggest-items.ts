'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting items for quick sale to butchers.
 *
 * - suggestItems - A function that takes butcher inventory and unfulfilled customer requests
 *   and suggests items for quick sale.
 * - SuggestItemsInput - The input type for the suggestItems function.
 * - SuggestItemsOutput - The return type for the suggestItems function, containing a list of suggested items.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestItemsInputSchema = z.object({
  butcherInventory: z
    .string()
    .describe('The current inventory of the butcher, as a string.'),
  unfulfilledRequests: z
    .string()
    .describe(
      'A list of unfulfilled customer requests, as a string. This represents customer intent.'
    ),
});
export type SuggestItemsInput = z.infer<typeof SuggestItemsInputSchema>;

const SuggestItemsOutputSchema = z.object({
  suggestedItems: z
    .string()
    .describe(
      'A list of suggested items for quick sale, based on inventory and unfulfilled requests. Should be formatted in markdown.'
    ),
});
export type SuggestItemsOutput = z.infer<typeof SuggestItemsOutputSchema>;

export async function suggestItems(input: SuggestItemsInput): Promise<SuggestItemsOutput> {
  return suggestItemsFlow(input);
}

const suggestItemsPrompt = ai.definePrompt({
  name: 'suggestItemsPrompt',
  input: {schema: SuggestItemsInputSchema},
  output: {schema: SuggestItemsOutputSchema},
  prompt: `You are an AI assistant helping butchers reduce waste and maximize profits.

  Based on the butcher's current inventory and unfulfilled customer requests, suggest items that can be marked up for quick sale.

  Format the output as a markdown list.

  Butcher Inventory:
  {{butcherInventory}}

  Unfulfilled Customer Requests:
  {{unfulfilledRequests}}`,
});

const suggestItemsFlow = ai.defineFlow(
  {
    name: 'suggestItemsFlow',
    inputSchema: SuggestItemsInputSchema,
    outputSchema: SuggestItemsOutputSchema,
  },
  async input => {
    const {output} = await suggestItemsPrompt(input);
    return output!;
  }
);
