import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIResponsePayload, Language } from '@/types';
import { AIResponseSchema } from '@/schemas/intake';
import { CLINICAL_INTAKE_SYSTEM_PROMPT } from './prompts';
import { DemoConversationContext, processDemoIntakeMessage } from './demo-engine';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export async function runIntakeTurn(
  userText: string,
  context: DemoConversationContext
): Promise<AIResponsePayload> {
  // If GEMINI_API_KEY is not configured or fails, fallback seamlessly to demo engine
  if (!genAI || !apiKey) {
    return processDemoIntakeMessage(userText, context);
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const prompt = `
${CLINICAL_INTAKE_SYSTEM_PROMPT}

Patient Preferred Language: ${context.language}
Current Extracted Fields JSON: ${JSON.stringify(context.extractedFields)}

Conversation History:
${context.messages.map((m) => `${m.sender.toUpperCase()}: ${m.text}`).join('\n')}

New Patient Message: "${userText}"

Extract structured information and return JSON adhering strictly to:
{
  "replyText": "spoken response to patient",
  "detectedLanguage": "${context.language}",
  "extractedFields": { "key": "value" },
  "missingFields": ["field_name"],
  "uncertainFields": ["field_name"],
  "needsConfirmation": boolean,
  "nextQuestion": "next single question",
  "intakeComplete": boolean,
  "staffReviewRequired": boolean,
  "escalationReason": "optional reason"
}
`;

    const result = await model.generateContent(prompt);
    const rawText = result.response.text();
    const parsed = JSON.parse(rawText);
    const validated = AIResponseSchema.parse(parsed);

    return validated as AIResponsePayload;
  } catch (err) {
    console.warn('Gemini API call failed or schema invalid. Falling back to Demo Engine:', err);
    return processDemoIntakeMessage(userText, context);
  }
}
