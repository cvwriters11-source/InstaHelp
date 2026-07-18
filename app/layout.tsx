import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "InstaHelp | One Tap. Real Help. Anytime. Anywhere.",
    template: "%s | InstaHelp",
  },
  description:
    "InstaHelp connects you instantly to emergency help in South Africa — live location sharing, contact alerts, and trusted response partners.",
  keywords: [
    "InstaHelp",
    "emergency app",
    "panic button",
    "South Africa",
    "personal safety",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-black font-sans text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
