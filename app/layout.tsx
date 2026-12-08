import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ujjwal Dubey — AI Automation & GTM",
  description:
    "AI automation systems and GTM engines. Building multi-channel outreach platforms, AI agents, and go-to-market infrastructure.",
  keywords: [
    "Ujjwal Dubey",
    "AI Automation",
    "GTM",
    "Lead Generation",
    "AI Agents",
    "Outreach Systems",
    "Growth",
  ],
  authors: [{ name: "Ujjwal Dubey" }],
  openGraph: {
    title: "Ujjwal Dubey — AI Automation & GTM",
    description: "AI automation systems and GTM engines. Building multi-channel outreach platforms, AI agents, and go-to-market infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={inter.variable}
    >
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
