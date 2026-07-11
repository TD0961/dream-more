import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DreamMore - Student Registration Portal",
  description: "Register for world-class courses and unlock your learning potential.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
        <LanguageProvider>
          <Navbar />
          <main className="pt-16 min-h-[calc(100vh-4rem)] flex flex-col">
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  );
}
