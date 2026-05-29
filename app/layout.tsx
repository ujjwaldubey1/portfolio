import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ujjwal Dubey | Jr. Blockchain Developer",
  description:
    "Cinematic portfolio of Ujjwal Dubey — Web3 & Blockchain developer building on Solana with Rust. Solana. Rust. Web3.",
  keywords: [
    "Ujjwal Dubey",
    "Blockchain Developer",
    "Solana",
    "Rust",
    "Web3",
  ],
  authors: [{ name: "Ujjwal Dubey" }],
  openGraph: {
    title: "Ujjwal Dubey | Jr. Blockchain Developer",
    description: "Building on Solana with Rust. The chain doesn't stop.",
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased noise-overlay grid-bg">
        {children}
      </body>
    </html>
  );
}
