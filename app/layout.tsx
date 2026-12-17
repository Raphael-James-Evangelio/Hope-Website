import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const heading = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "General Santos Hope Christian School",
  description:
    "Christ-centered education in General Santos City from Preschool to Senior High School. A community where every child is known, supported, and challenged to grow.",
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
      "Christ-centered education in General Santos City, from Preschool to Senior High School.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${heading.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
