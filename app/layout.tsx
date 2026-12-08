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
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-ud.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/apple-touch-icon.jpg" }],
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "en_IN",
    siteName: "Ujjwal Dubey",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 675,
        alt: "Ujjwal Dubey — AI Automation Builder hero",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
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
