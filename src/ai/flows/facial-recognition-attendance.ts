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
import { haversineDistance } from '@/lib/haversine-distance';

const MarkAttendanceWithFacialRecognitionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the user, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' 
    ),
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
  geoFenceLatitude: z.number().describe('The latitude of the center of the geo-fence.'),
  geoFenceLongitude: z.number().describe('The longitude of the center of the geo-fence.'),
  geoFenceRadius: z.number().describe('The radius of the geo-fence in meters.'),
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
  input: {schema: z.object({ photoDataUri: z.string() })},
  output: {schema: MarkAttendanceWithFacialRecognitionOutputSchema},
  prompt: `You are an AI attendance system that marks attendance based on facial recognition.

You will receive a photo of the user. Use facial recognition to verify the identity of the user in the photo. 

Return attendanceMarked as true if facial recognition can authenticate the identity.
If you cannot, return attendanceMarked as false and provide a reason in the message.

Photo: {{media url=photoDataUri}}
`,
});

const markAttendanceWithFacialRecognitionFlow = ai.defineFlow(
  {
    name: 'markAttendanceWithFacialRecognitionFlow',
    inputSchema: MarkAttendanceWithFacialRecognitionInputSchema,
    outputSchema: MarkAttendanceWithFacialRecognitionOutputSchema,
  },
  async (input) => {
    const distance = haversineDistance(
        { latitude: input.latitude, longitude: input.longitude },
        { latitude: input.geoFenceLatitude, longitude: input.geoFenceLongitude }
    );

    if (distance > input.geoFenceRadius) {
        return {
            attendanceMarked: false,
            message: 'User is not within the geo-fence.',
        };
    }
    
    const {output} = await prompt({ photoDataUri: input.photoDataUri });
    return output!;
  }
);
