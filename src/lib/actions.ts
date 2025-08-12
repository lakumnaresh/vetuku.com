
'use server';

import { generateListingDescription } from '@/ai/flows/generate-listing-description';
import { getAiSafetyTip } from '@/ai/flows/ai-safety-tips';
import { suggestListingPrice } from '@/ai/flows/suggest-listing-price';
import { z } from 'zod';

const generateDescriptionSchema = z.object({
  title: z.string().min(1, { message: 'Title is required.' }),
  category: z.string().min(1, { message: 'Category is required.' }),
});

export async function generateDescriptionAction(formData: FormData) {
  const validatedFields = generateDescriptionSchema.safeParse({
    title: formData.get('title'),
    category: formData.get('category'),
  });

  if (!validatedFields.success) {
    return { error: 'Title and category are required to generate a description.' };
  }

  try {
    const { description } = await generateListingDescription(validatedFields.data);
    return { description };
  } catch (error) {
    console.error(error);
    return { error: 'Failed to generate description. Please try again.' };
  }
}

const suggestPriceSchema = z.object({
    title: z.string().min(1, { message: 'Title is required.' }),
    category: z.string().min(1, { message: 'Category is required.' }),
    description: z.string(),
});

export async function suggestPriceAction(formData: FormData) {
    const validatedFields = suggestPriceSchema.safeParse({
        title: formData.get('title'),
        category: formData.get('category'),
        description: formData.get('description'),
    });

    if (!validatedFields.success) {
        return { error: 'Title and category are required to suggest a price.' };
    }

    try {
        const { suggestedPriceRange } = await suggestListingPrice(validatedFields.data);
        return { suggestion: suggestedPriceRange };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to suggest a price. Please try again.' };
    }
}


const getSafetyTipSchema = z.object({
  category: z.string(),
});

export async function getSafetyTipAction(category: string) {
    const validatedFields = getSafetyTipSchema.safeParse({ category });

    if (!validatedFields.success) {
        return { error: 'Category is required to get a safety tip.' };
    }

    try {
        const { safetyTip } = await getAiSafetyTip({ itemCategory: validatedFields.data.category });
        return { tip: safetyTip };
    } catch (error) {
        console.error(error);
        return { error: 'Failed to get a safety tip.' };
    }
}
