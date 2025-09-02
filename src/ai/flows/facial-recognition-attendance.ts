'use server';

/**
 * @fileOverview This file defines a Genkit flow for marking attendance using facial recognition.
 *
 * - markAttendanceWithFacialRecognition - A function that marks attendance using facial recognition.
 * - MarkAttendanceWithFacialRecognitionInput - The input type for the markAttendanceWithFacialRecognition function.
 * - MarkAttendanceWithFacialRecognitionOutput - The return type for the markAttendanceWithFacialRecognition function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarkAttendanceWithFacialRecognitionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
});
export type MarkAttendanceWithFacialRecognitionInput = z.infer<typeof MarkAttendanceWithFacialRecognitionInputSchema>;

const MarkAttendanceWithFacialRecognitionOutputSchema = z.object({
  attendanceMarked: z.boolean().describe('Whether the attendance was successfully marked.'),
  message: z.string().describe('A message indicating the result of the attendance marking attempt.'),
});
export type MarkAttendanceWithFacialRecognitionOutput = z.infer<typeof MarkAttendanceWithFacialRecognitionOutputSchema>;

export async function markAttendanceWithFacialRecognition(input: MarkAttendanceWithFacialRecognitionInput): Promise<MarkAttendanceWithFacialRecognitionOutput> {
  return markAttendanceWithFacialRecognitionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'markAttendanceWithFacialRecognitionPrompt',
  input: {schema: MarkAttendanceWithFacialRecognitionInputSchema},
  output: {schema: MarkAttendanceWithFacialRecognitionOutputSchema},
  prompt: `You are an AI attendance system that marks attendance based on facial recognition and geo-fencing.

You will receive a photo of the user, their latitude, and their longitude.

First, verify that the user is within the geo-fence. The geo-fence is defined as being within 10 meters of latitude 37.7749 and longitude -122.4194 (San Francisco).

If the user is not within the geo-fence, return attendanceMarked as false and a message indicating that the user is not within the geo-fence.

If the user is within the geo-fence, use facial recognition to verify the identity of the user in the photo. Return attendanceMarked as true if facial recognition can authenticate the identity.

Photo: {{media url=photoDataUri}}
Latitude: {{{latitude}}}
Longitude: {{{longitude}}}`,
});

const markAttendanceWithFacialRecognitionFlow = ai.defineFlow(
  {
    name: 'markAttendanceWithFacialRecognitionFlow',
    inputSchema: MarkAttendanceWithFacialRecognitionInputSchema,
    outputSchema: MarkAttendanceWithFacialRecognitionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
