import { NextResponse } from 'next/server';
import { processMedicalDocument } from '@/lib/documents/ocr-processor';
import { mockStore } from '@/lib/supabase/mock-store';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;
    const sessionId = (formData.get('sessionId') as string) || 'session-1042';

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate size (< 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size exceeds 10MB limit' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Process OCR / Text extraction
    const extractionResult = await processMedicalDocument(
      buffer,
      file.type,
      file.name
    );

    const docId = `doc-${Date.now()}`;
    const docRecord = {
      id: docId,
      sessionId,
      fileName: file.name,
      fileType: file.type,
      storagePath: `/uploads/${file.name}`,
      extractionStatus: extractionResult.status,
      extractedText: extractionResult.rawText,
      extractedFields: extractionResult.extractedFields,
      createdAt: new Date().toISOString(),
    };

    mockStore.addDocument(sessionId, docRecord);

    return NextResponse.json({
      success: true,
      document: docRecord,
      extractedFields: extractionResult.extractedFields,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Upload processing error' }, { status: 500 });
  }
}
