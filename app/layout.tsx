import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Piyush Chaudhary // Portfolio",
  description:
    "Portfolio of Piyush Chaudhary (Roll No: 202456270) — B.Tech Computer Science & Engineering student at NIST University, Berhampur. Full-Stack Developer specializing in React, Next.js 14, Python, and SQL.",
  keywords: [
    "Piyush Chaudhary",
    "Pannnnniiiii",
    "Munni",
    "202456270",
    "NIST University",
    "Computer Science Engineering",
    "Full Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Python Developer",
  ],
  authors: [{ name: "Piyush Chaudhary" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#050508] text-[#e8f0f8] antialiased selection:bg-[var(--accent-500)] selection:text-[#050508]">
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
