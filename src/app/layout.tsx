import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ScaleAlpha - AI Automation Agency',
  description: 'From lead generation to full automation — we build systems that grow your business.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="bg-brand-dark min-h-screen selection:bg-[#00ffcc]/30 selection:text-[#00ffcc]">
          {children}
        </div>
      </body>
    </html>
  );
}
