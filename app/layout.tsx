import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beautiful QR Code Generator - Free Custom QR Codes",
  description:
    "Create stunning, customizable QR codes for free. Choose your own colors, download as PNG or SVG, and never worry about watermarks. Fast, private, and easy to use.",
  keywords: [
    "QR code generator",
    "free QR code",
    "custom QR code",
    "QR code maker",
    "QR code creator",
  ],
  openGraph: {
    title: "Beautiful QR Code Generator - Free Custom QR Codes",
    description:
      "Create stunning, customizable QR codes for free. Choose your own colors, download as PNG or SVG.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Beautiful QR Code Generator - Free Custom QR Codes",
    description:
      "Create stunning, customizable QR codes for free. Choose your own colors, download as PNG or SVG.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
