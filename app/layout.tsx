import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MediBrief AI — Less paperwork. More patient care.',
  description: 'Multilingual AI voice assistant and pre-intake engine for outpatient departments in India.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
