import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron" });

export const metadata: Metadata = {
  title: "PsycheScan AI - Neuro-Sync Assessment",
  description: "Advanced psychometric assessment powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={cn(inter.variable, orbitron.variable, "font-sans antialiased bg-black text-white selection:bg-cyan-500/30")}>
        <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-[#0a0a0a] to-black -z-10" />
        <div className="relative z-0 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
