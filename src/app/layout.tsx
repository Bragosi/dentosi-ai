
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


import UserSync from "../components/UserSync";
import TanStackProvider from "../components/providers/TanStackProvider";
import { Toaster } from "sonner";
import ClerkProvider from "../components/clerk-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Dentosi AI",
  description: "Get AI generated dental treatment plans in seconds.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <TanStackProvider>
            <UserSync />
            {children}
            <Toaster
              richColors
              position="top-center"
              theme="dark"
            />
          </TanStackProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
