import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AuthHandler from "@/components/AuthHandler";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Interext - Discover, Connect, and Vibe Nearby",
  description: "A location-based social web app that helps users find and connect with nearby people who share similar moods or activities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-gray-50 min-h-screen`}
      >
        <ThemeProvider>
          <AuthHandler />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}