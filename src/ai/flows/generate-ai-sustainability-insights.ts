'use server';
/**
 * @fileOverview Generates AI-assisted key insights from sustainability data.
 *
 * - generateSustainabilityInsights - A function that generates sustainability insights.
 * - GenerateSustainabilityInsightsInput - The input type for the generateSustainabilityInsights function.
 * - GenerateSustainabilityInsightsOutput - The return type for the generateSustainabilityInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSustainabilityInsightsInputSchema = z.object({
  energyKWh: z.number().describe('Energy consumption in kWh.'),
  waterLitres: z.number().describe('Water consumption in Litres.'),
  wasteKg: z.number().describe('Waste generated in kg.'),
  transportKm: z.number().describe('Distance traveled in km.'),
  previousMonthEnergyKWh: z
    .number()
    .describe('Previous month energy consumption in kWh.'),
  previousMonthWaterLitres: z
    .number()
    .describe('Previous month water consumption in Litres.'),
  previousMonthWasteKg: z.number().describe('Previous month waste generated in kg.'),
  previousMonthTransportKm: z
    .number()
    .describe('Previous month distance traveled in km.'),
});
export type GenerateSustainabilityInsightsInput = z.infer<
  typeof GenerateSustainabilityInsightsInputSchema
>;

const GenerateSustainabilityInsightsOutputSchema = z.object({
  insights: z.string().describe('Key insights generated from the sustainability data.'),
});
export type GenerateSustainabilityInsightsOutput = z.infer<
  typeof GenerateSustainabilityInsightsOutputSchema
>;

export async function generateSustainabilityInsights(
  input: GenerateSustainabilityInsightsInput
): Promise<GenerateSustainabilityInsightsOutput> {
  return generateSustainabilityInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSustainabilityInsightsPrompt',
  input: {schema: GenerateSustainabilityInsightsInputSchema},
  output: {schema: GenerateSustainabilityInsightsOutputSchema},
  prompt: `You are an AI assistant providing sustainability insights based on the provided data.

  Analyze the current month's sustainability data in comparison to the previous month's data and generate key insights. Focus on identifying significant changes and potential areas for improvement.

  Current Month Data:
  - Energy Consumption: {{energyKWh}} kWh
  - Water Consumption: {{waterLitres}} Litres
  - Waste Generation: {{wasteKg}} kg
  - Transportation: {{transportKm}} km

  Previous Month Data:
  - Energy Consumption: {{previousMonthEnergyKWh}} kWh
  - Water Consumption: {{previousMonthWaterLitres}} Litres
  - Waste Generation: {{previousMonthWasteKg}} kg
  - Transportation: {{previousMonthTransportKm}} km

  Provide the insights in a concise and actionable manner.
  `,
});

const generateSustainabilityInsightsFlow = ai.defineFlow(
  {
    name: 'generateSustainabilityInsightsFlow',
    inputSchema: GenerateSustainabilityInsightsInputSchema,
    outputSchema: GenerateSustainabilityInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
