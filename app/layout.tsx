import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "General Santos Hope Christian School",
  description:
    "A Christ-centered school in General Santos City forming character, faith, and excellence from preschool to senior high.",
  keywords: [
    "Hope Christian School",
    "General Santos City",
    "Christian school",
    "enrollment",
    "preschool",
    "elementary",
    "high school",
  ],
  openGraph: {
    title: "General Santos Hope Christian School",
    description:
      "Nurturing minds. Forming character. Anchored in hope.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
