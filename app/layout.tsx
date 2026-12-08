import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const title = "Ujjwal Dubey — AI Automation & GTM";
const description =
  "Ujjwal Dubey builds AI automation systems and the go-to-market engines that use them. Based in Mumbai, India.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Ujjwal Dubey",
    "AI Automation",
    "GTM",
    "Applied AI",
    "Forward Deployed Engineer",
    "Solutions Engineer",
    "Growth",
  ],
  authors: [{ name: "Ujjwal Dubey" }],
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-bg font-sans antialiased text-ink">{children}</body>
    </html>
  );
}
