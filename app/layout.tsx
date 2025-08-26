import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "บริษัทก่อสร้าง ABC - งานก่อสร้างคุณภาพ",
  description: "บริษัทก่อสร้างมืออาชีพ ให้บริการงานก่อสร้าง ออกแบบ และรับเหมาก่อสร้าง",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
  <body className={`${prompt.variable} font-sans antialiased`}>
        <Navigation />
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
