import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "./lib/locale-context";
import { ToastProvider } from "./lib/toast-context";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ToastContainer } from "./components/toast-container";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TECH - Precision Engineering Solutions",
  description: "Advanced manufacturing with AI-powered optimization. Fast turnaround, premium quality.",
  keywords: "manufacturing, engineering, CNC, precision, prototyping",
  openGraph: {
    title: "TECH - Precision Engineering Solutions",
    description: "Advanced manufacturing with AI-powered optimization",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LocaleProvider>
          <ToastProvider>
            <Header />
            {children}
            <Footer />
            <ToastContainer />
          </ToastProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
