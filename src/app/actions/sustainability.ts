'use server';

import { generateSustainabilityInsights, GenerateSustainabilityInsightsInput } from '@/ai/flows/generate-ai-sustainability-insights';

export async function getAIInsights(input: GenerateSustainabilityInsightsInput) {
  try {
    const result = await generateSustainabilityInsights(input);
    return { success: true, insights: result.insights };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate AI insights.' };
  }
}
