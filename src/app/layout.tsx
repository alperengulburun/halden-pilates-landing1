import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Halden Pilates — Small-group Reformer & Mat Pilates",
  description:
    "Small classes, expert instructors and a calm studio. Book your free trial Pilates class today.",
  openGraph: {
    title: "Halden Pilates — Book a free trial class",
    description: "Small-group Reformer & Mat Pilates. Your first class is on us.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
