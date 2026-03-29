import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PocketGuru AI - Financial Co-Pilot",
  description: "Autonomous Financial Co-Pilot for tracking, analyzing, and predicting financial behavior.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      appearance={{
        baseTheme: dark,
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
        suppressHydrationWarning
      >
        <body 
          className="min-h-full flex flex-col md:flex-row bg-background text-foreground"
          suppressHydrationWarning
        >
          <Providers>
            <Sidebar />
            <div className="flex-1 flex flex-col min-h-screen max-w-full overflow-hidden">
              <Header />
              <main className="flex-1 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]">
                <div className="p-4 md:p-8">
                  {children}
                </div>
              </main>
            </div>
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
