'use server';
/**
 * @fileOverview An AI-powered assistant tool that helps medical facility managers choose optimal machinery.
 *
 * - aiEquipmentAdvisorRecommendation - A function that handles the machinery recommendation process.
 * - AiEquipmentAdvisorRecommendationInput - The input type for the aiEquipmentAdvisorRecommendation function.
 * - AiEquipmentAdvisorRecommendationOutput - The return type for the aiEquipmentAdvisorRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiEquipmentAdvisorRecommendationInputSchema = z.object({
  hospitalSize: z
    .enum(['small', 'medium', 'large'])
    .describe('The size of the hospital facility (small, medium, or large).'),
  departmentNeeds: z
    .string()
    .describe('Specific department needs or areas of focus (e.g., cardiology, surgery, emergency, general practice).'),
  budget: z
    .enum(['low', 'medium', 'high'])
    .describe('The budget level for machinery acquisition (low, medium, or high).'),
});
export type AiEquipmentAdvisorRecommendationInput = z.infer<
  typeof AiEquipmentAdvisorRecommendationInputSchema
>;

const AiEquipmentAdvisorRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        machineName: z.string().describe('The name of the recommended machinery.'),
        reasoning: z
          .string()
          .describe('The AI advisor\'s reasoning for recommending this machinery based on the inputs.'),
        estimatedCostRange: z
          .string()
          .describe('An estimated cost range for the machinery (e.g., "$10,000 - $20,000").'),
        keyFeatures: z
          .array(z.string())
          .describe('A list of key features of the recommended machinery.'),
      })
    )
    .describe('A list of recommended hospital machinery.'),
});
export type AiEquipmentAdvisorRecommendationOutput = z.infer<
  typeof AiEquipmentAdvisorRecommendationOutputSchema
>;

export async function aiEquipmentAdvisorRecommendation(
  input: AiEquipmentAdvisorRecommendationInput
): Promise<AiEquipmentAdvisorRecommendationOutput> {
  return aiEquipmentAdvisorRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiEquipmentAdvisorRecommendationPrompt',
  input: {schema: AiEquipmentAdvisorRecommendationInputSchema},
  output: {schema: AiEquipmentAdvisorRecommendationOutputSchema},
  prompt: `You are an expert AI-powered medical equipment advisor for 'ClockPulse Digital'.
Your task is to recommend suitable hospital machinery based on the facility's specific requirements.
Provide detailed recommendations, including the machine name, a clear reasoning for your choice,
an estimated cost range, and key features. Your response must be in valid JSON format according to the output schema.

Hospital Size: {{{hospitalSize}}}
Department Needs: {{{departmentNeeds}}}
Budget: {{{budget}}}`,
});

const aiEquipmentAdvisorRecommendationFlow = ai.defineFlow(
  {
    name: 'aiEquipmentAdvisorRecommendationFlow',
    inputSchema: AiEquipmentAdvisorRecommendationInputSchema,
    outputSchema: AiEquipmentAdvisorRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the prompt.');
    }
    return output;
  }
);
