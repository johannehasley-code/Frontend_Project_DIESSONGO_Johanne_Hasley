
import type { Metadata } from "next";

import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArticleProvider } from "@/Context/ArticleContext";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "ByteBlog - Articles sur la Tech, Design et Lifestyle",
  description: "Découvrez des articles captivants sur la technologie, le design, les affaires et le lifestyle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <Navbar />
        <Sidebar />
        <ArticleProvider>
        {children}
        </ArticleProvider>
        <Footer />
      </body>
    </html>
  );
}