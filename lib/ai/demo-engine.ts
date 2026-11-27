import { AIResponsePayload, Language } from '@/types';
import { EMERGENCY_SYMPTOMS } from './prompts';

export interface DemoConversationContext {
  messages: Array<{ sender: 'ai' | 'patient'; text: string }>;
  language: Language;
  extractedFields: Record<string, string>;
}

export function processDemoIntakeMessage(
  userText: string,
  context: DemoConversationContext
): AIResponsePayload {
  const lower = userText.toLowerCase();
  const lang = context.language || 'hinglish';
  const fields = { ...context.extractedFields };

  // 1. Check for emergency symptoms
  const isEmergency = EMERGENCY_SYMPTOMS.some((sym) => lower.includes(sym));
  if (isEmergency) {
    return {
      replyText:
        lang === 'hi' || lang === 'hinglish'
          ? 'Aapke lakshan gambhir ho sakte hain. Kripya turant hospital ke receptionist ya staff se sampark karein. Main emergency review alert bhej raha hoon.'
          : 'Your symptoms may require immediate medical attention. Please inform the hospital staff or receptionist right away. I have alerted the emergency review queue.',
      detectedLanguage: lang,
      extractedFields: fields,
      missingFields: [],
      uncertainFields: [],
      needsConfirmation: true,
      nextQuestion: 'Emergency staff notified.',
      intakeComplete: false,
      staffReviewRequired: true,
      escalationReason: 'Emergency symptom detected: Possible severe chest or respiratory concern.',
    };
  }

  // 2. Check for Voice Correction ("Teen nahi, paanch din", "5 days", "not 3 days")
  if (
    lower.includes('nahi') ||
    lower.includes('not') ||
    lower.includes('correction') ||
    lower.includes('paanch') ||
    lower.includes('5') ||
    lower.includes('change')
  ) {
    if (lower.includes('paanch') || lower.includes('5') || lower.includes('five')) {
      fields['symptom_duration'] = '5 days';
      fields['chief_complaint'] = fields['chief_complaint']
        ? fields['chief_complaint'].replace(/3 days|three days/gi, '5 days')
        : 'Fever and weakness for 5 days';

      const reply =
        lang === 'hi' || lang === 'hinglish'
          ? 'Dhanyawad. Maine bukhar ki avadhi ko 3 din se badalkar 5 din kar diya hai. Kya baaki saari jaankari sahi hai?'
          : 'Thank you. I have updated the fever duration from 3 days to 5 days. Is the rest of the information accurate?';

      return {
        replyText: reply,
        detectedLanguage: lang,
        extractedFields: fields,
        missingFields: [],
        uncertainFields: [],
        needsConfirmation: true,
        nextQuestion: 'Is the updated information correct?',
        intakeComplete: true,
        staffReviewRequired: false,
      };
    }
  }

  // 3. Sequential Extraction based on conversation stage
  // If user mentions fever / weakness / pain / cough
  if (
    lower.includes('bukhar') ||
    lower.includes('fever') ||
    lower.includes('weakness') ||
    lower.includes('kamzori') ||
    lower.includes('dard') ||
    lower.includes('pain')
  ) {
    if (lower.includes('teen') || lower.includes('3')) {
      fields['symptom_duration'] = '3 days';
    }
    fields['chief_complaint'] = userText;

    if (!fields['reported_medication']) {
      const reply =
        lang === 'hi' || lang === 'hinglish'
          ? 'Samajh gaya. Kya aapne is takleef ke liye abhi tak koi dawa li hai?'
          : 'Understood. Have you taken any medication for this issue so far?';

      return {
        replyText: reply,
        detectedLanguage: lang,
        extractedFields: fields,
        missingFields: ['reported_medication', 'existing_conditions'],
        uncertainFields: [],
        needsConfirmation: false,
        nextQuestion: reply,
        intakeComplete: false,
        staffReviewRequired: false,
      };
    }
  }

  // If user answers medication question (e.g. Paracetamol)
  if (
    lower.includes('paracetamol') ||
    lower.includes('crocin') ||
    lower.includes('dawa') ||
    lower.includes('medicine') ||
    lower.includes('li thi') ||
    lower.includes('taken')
  ) {
    fields['reported_medication'] = userText;

    if (!fields['existing_conditions']) {
      const reply =
        lang === 'hi' || lang === 'hinglish'
          ? 'Kya aapko pehle se diabetes, blood pressure ya koi aur medical condition hai?'
          : 'Do you have any existing medical conditions such as diabetes or high blood pressure?';

      return {
        replyText: reply,
        detectedLanguage: lang,
        extractedFields: fields,
        missingFields: ['existing_conditions'],
        uncertainFields: [],
        needsConfirmation: false,
        nextQuestion: reply,
        intakeComplete: false,
        staffReviewRequired: false,
      };
    }
  }

  // If user answers condition question (e.g. Diabetes)
  if (
    lower.includes('diabetes') ||
    lower.includes('sugar') ||
    lower.includes('bp') ||
    lower.includes('pressure') ||
    lower.includes('none') ||
    lower.includes('nahi')
  ) {
    fields['existing_conditions'] = userText;

    const reply =
      lang === 'hi' || lang === 'hinglish'
        ? 'Aapki jankari record ho gayi hai. Kya aapke paas doctor ko dikhane ke liye koi pichli prescription ya report hai?'
        : 'Your information has been recorded. Do you have any previous medical reports or prescriptions to upload?';

    return {
      replyText: reply,
      detectedLanguage: lang,
      extractedFields: fields,
      missingFields: [],
      uncertainFields: [],
      needsConfirmation: false,
      nextQuestion: reply,
      intakeComplete: true,
      staffReviewRequired: false,
    };
  }

  // Default fallback response
  const genericReply =
    lang === 'hi' || lang === 'hinglish'
      ? 'Aapki baat note kar li gayi hai. Kya aap iske baare mein kuch aur bataana chahte hain?'
      : 'Thank you for sharing. Is there any other detail regarding your health concern?';

  return {
    replyText: genericReply,
    detectedLanguage: lang,
    extractedFields: fields,
    missingFields: [],
    uncertainFields: [],
    needsConfirmation: false,
    nextQuestion: genericReply,
    intakeComplete: false,
    staffReviewRequired: false,
  };
}
