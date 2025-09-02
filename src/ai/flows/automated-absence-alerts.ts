'use server';

/**
 * @fileOverview A flow for generating automated absence alerts based on irregular attendance patterns.
 *
 * - generateAbsenceAlert - A function that generates absence alerts.
 * - AbsenceAlertInput - The input type for the generateAbsenceAlert function.
 * - AbsenceAlertOutput - The return type for the generateAbsenceAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AbsenceAlertInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  attendanceRecords: z.string().describe('Attendance records for the student, as a string.'),
  absenceThreshold: z.number().describe('The threshold for triggering an absence alert (e.g., 3 for 3 consecutive absences).'),
});
export type AbsenceAlertInput = z.infer<typeof AbsenceAlertInputSchema>;

const AbsenceAlertOutputSchema = z.object({
  alertMessage: z.string().describe('A message indicating the absence alert and the details of the irregular attendance pattern.'),
  requiresAction: z.boolean().describe('Whether the alert requires action from the administrator.'),
});
export type AbsenceAlertOutput = z.infer<typeof AbsenceAlertOutputSchema>;

export async function generateAbsenceAlert(input: AbsenceAlertInput): Promise<AbsenceAlertOutput> {
  return absenceAlertFlow(input);
}

const absenceAlertPrompt = ai.definePrompt({
  name: 'absenceAlertPrompt',
  input: {schema: AbsenceAlertInputSchema},
  output: {schema: AbsenceAlertOutputSchema},
  prompt: `You are an AI assistant that identifies irregular attendance patterns and generates alerts for school administrators.

  Analyze the student's attendance records and determine if an alert should be generated based on the consecutive absence threshold.

  Student Name: {{{studentName}}}
  Attendance Records: {{{attendanceRecords}}}
  Absence Threshold: {{{absenceThreshold}}}
  
  If the student has been absent for more than {{{absenceThreshold}}} consecutive days, generate an alert message indicating the dates of absence and the need for administrative action.  Set requiresAction to true.
  If the student has not been absent for more than {{{absenceThreshold}}} consecutive days, generate a message that no action is required and set requiresAction to false.
  `,
});

const absenceAlertFlow = ai.defineFlow(
  {
    name: 'absenceAlertFlow',
    inputSchema: AbsenceAlertInputSchema,
    outputSchema: AbsenceAlertOutputSchema,
  },
  async input => {
    const {output} = await absenceAlertPrompt(input);
    return output!;
  }
);
