import type { Metadata } from "next";
import "./globals.css";

import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  title: {
    default: "ViktechNG — Build. Grow. Secure.",
    template: "%s | ViktechNG",
  },

  description:
    "ViktechNG helps businesses build powerful websites, grow their digital presence, and secure their technology.",

  keywords: [
    "ViktechNG",
    "web development",
    "website development",
    "digital marketing",
    "digital advertising",
    "cybersecurity",
    "penetration testing",
    "business websites",
  ],

  authors: [
    {
      name: "ViktechNG",
    },
  ],

  creator: "ViktechNG",

  metadataBase: new URL(
    "https://viktechng.com"
  ),

  openGraph: {
    title: "ViktechNG — Build. Grow. Secure.",
    description:
      "We build digital experiences, grow businesses online, and secure the technology behind them.",
    url: "https://viktechng.com",
    siteName: "ViktechNG",
    type: "website",
    locale: "en_NG",
  },

  twitter: {
    card: "summary_large_image",
    title: "ViktechNG — Build. Grow. Secure.",
    description:
      "Web Development. Digital Growth. Cybersecurity.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Preloader />
        <SmoothScroll />
        <CustomCursor />
        <StructuredData />

        {children}
      </body>
    </html>
  );
}