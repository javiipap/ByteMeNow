import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/app/_components/header';
import { GlobalContextProvider } from '@/utils/context';
import { validateSessionToken } from '@/lib/auth/sessions';
import { getCookie } from '@/lib/cookies';
import { Toaster } from '@/components/ui/sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'ByteMeNow',
  description: 'Dale un byte a tus fotos',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session = undefined;

  try {
    const sessionToken = await getCookie('session_token');
    session = await validateSessionToken(sessionToken!);
  } catch {}

  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GlobalContextProvider session={session}>
          <Header />
          {children}
        </GlobalContextProvider>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
