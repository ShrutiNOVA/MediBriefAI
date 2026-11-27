import { NextResponse } from 'next/server';
import { runIntakeTurn } from '@/lib/ai/gemini-adapter';
import { mockStore } from '@/lib/supabase/mock-store';
import { z } from 'zod';

const RequestSchema = z.object({
  sessionId: z.string(),
  userText: z.string().min(1),
  language: z.enum(['en', 'hi', 'hinglish', 'kn']),
  extractedFields: z.record(z.string()).default({}),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { sessionId, userText, language, extractedFields } = RequestSchema.parse(body);

    // Save patient message
    mockStore.addMessage(sessionId, {
      id: `msg-${Date.now()}`,
      sessionId,
      sender: 'patient',
      text: userText,
      detectedLanguage: language,
      timestamp: new Date().toISOString(),
    });

    const previousMessages = mockStore.getMessages(sessionId).map((m) => ({
      sender: m.sender as 'ai' | 'patient',
      text: m.text,
    }));

    const aiResponse = await runIntakeTurn(userText, {
      messages: previousMessages,
      language,
      extractedFields,
    });

    // Save AI response message
    mockStore.addMessage(sessionId, {
      id: `msg-ai-${Date.now()}`,
      sessionId,
      sender: 'ai',
      text: aiResponse.replyText,
      detectedLanguage: aiResponse.detectedLanguage,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      aiResponse,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Server error' }, { status: 400 });
  }
}
