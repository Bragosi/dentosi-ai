import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Clerkprovider from "@/src/components/clerk-provider";
import UserSync from "../components/UserSync";
import TanStackProvider from "../components/providers/TanStackProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dentosi AI",
  description: "Get AI generated dental treatment plans in seconds.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <TanStackProvider>
    <Clerkprovider>
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      >
        <body className="min-h-full flex flex-col">
          <UserSync />
          {children}
        </body>
      </html>
    </Clerkprovider>
        </TanStackProvider>
  );
}
