import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calendar Calc",
  description: "Professional Date & Experience Calculator",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en'>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <Navbar />
        <main className='flex-grow container mx-auto px-4 py-8'>
          {children}
        </main>
        <footer className='border-t border-border py-6 text-center text-sm text-muted'>
          <p>
            © {new Date().getFullYear()} Calendar Calc. Professional Date Tools.
          </p>
        </footer>
      </body>
    </html>
  );
}
