'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams, useParams } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import {
  UploadCloud,
  FileText,
  Camera,
  CheckCircle2,
  Trash2,
  ArrowRight,
  AlertCircle,
  File,
  Loader2,
} from 'lucide-react';

function DocumentUploadContent() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();

  const sessionId = (params?.sessionId as string) || 'session-1042';
  const token = searchParams.get('token') || 'MB-1042';
  const fieldsParam = searchParams.get('fields') || '{}';

  const [uploadedDocs, setUploadedDocs] = useState<Array<any>>([]);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setError(null);

    const file = files[0];
    const formData = new FormData();
    formData.append('file', file);
    formData.append('sessionId', sessionId);

    try {
      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setUploadedDocs((prev) => [...prev, data.document]);
    } catch (err: any) {
      setError(err.message || 'File upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const removeDoc = (id: string) => {
    setUploadedDocs((prev) => prev.filter((doc) => doc.id !== id));
  };

  const proceedToReview = () => {
    const query = new URLSearchParams({
      token,
      fields: fieldsParam,
      docsCount: uploadedDocs.length.toString(),
    }).toString();

    router.push(`/patient/review/${sessionId}?${query}`);
  };

  return (
    <main className="max-w-xl mx-auto px-4 py-8 w-full flex-1">
      <div className="text-center mb-8">
        <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center mx-auto mb-3">
          <FileText className="w-6 h-6" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Upload Medical Records</h1>
        <p className="text-xs text-slate-600 mt-1">
          Upload prescriptions, lab reports, or discharge summaries for your doctor.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        {/* Upload Dropzone */}
        <div className="border-2 border-dashed border-teal-200 bg-teal-50/40 hover:bg-teal-50 rounded-2xl p-6 text-center transition cursor-pointer relative">
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <UploadCloud className="w-10 h-10 text-teal-600 mx-auto mb-2" />
          <p className="text-sm font-bold text-slate-900">
            Drop your files here, or <span className="text-teal-600 underline">browse</span>
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Supports PDF, JPG, PNG (Max 10MB)
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-xs">
            <Camera className="w-3.5 h-3.5 text-teal-600" />
            <span>Use Mobile Camera</span>
          </div>
        </div>

        {isUploading && (
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3 text-xs text-slate-700">
            <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
            <span>Processing document with OCR text extraction...</span>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Uploaded Documents List */}
        {uploadedDocs.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-700">Uploaded Documents ({uploadedDocs.length})</h3>
            {uploadedDocs.map((doc) => (
              <div
                key={doc.id}
                className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                    <File className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 truncate max-w-[200px]">{doc.fileName}</p>
                    <p className="text-[10px] text-teal-700 font-semibold uppercase">
                      Status: {doc.extractionStatus}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeDoc(doc.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Action Button */}
        <div className="pt-2">
          <button
            onClick={proceedToReview}
            className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold text-sm shadow-sm transition flex items-center justify-center gap-2"
          >
            <span>{uploadedDocs.length > 0 ? 'Proceed to Final Review' : 'Skip & Proceed to Review'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </main>
  );
}

export default function DocumentUploadPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-8 text-center text-xs">Loading document uploader...</div>}>
        <DocumentUploadContent />
      </Suspense>
    </div>
  );
}
