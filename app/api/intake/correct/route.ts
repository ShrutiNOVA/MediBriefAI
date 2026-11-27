import { NextResponse } from 'next/server';
import { runIntakeTurn } from '@/lib/ai/gemini-adapter';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  sessionId: z.string(),
  correctionText: z.string().min(1),
  language: z.enum(['en', 'hi', 'hinglish', 'kn']),
  extractedFields: z.record(z.string()),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sessionId, correctionText, language, extractedFields } = RequestSchema.parse(body);

    mockStore.addMessage(sessionId, {
      id: `msg-corr-${Date.now()}`,
      sessionId,
      sender: 'patient',
      text: `Correction: ${correctionText}`,
      detectedLanguage: language,
      timestamp: new Date().toISOString(),
    });

    const previousMessages = mockStore.getMessages(sessionId).map((m) => ({
      sender: m.sender as 'ai' | 'patient',
      text: m.text,
    }));

    const aiResponse = await runIntakeTurn(correctionText, {
      messages: previousMessages,
      language,
      extractedFields,
    });

    return NextResponse.json({
      success: true,
      updatedFields: aiResponse.extractedFields,
      replyText: aiResponse.replyText,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
