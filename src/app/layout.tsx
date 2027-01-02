import { Suspense } from "react";
import type { Metadata } from "next";
import {
  Funnel_Display,
  JetBrains_Mono,
  Orbitron,
  Space_Grotesk,
} from "next/font/google";
import { Toaster } from "sonner";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { DashboardShortcut } from "@/components/shared/DashboardShortcut";
import { FloatingContactMenu } from "@/components/shared/FloatingContactMenu";
import { ScrollIndicator } from "@/components/shared/ScrollIndicator";
import "./globals.css";

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-funnel-display",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-orbitron",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "EWU Innovators",
  description:
    "East West University’s student team for web apps, mobile apps, cyber security and robotics.",
  keywords: [
    "EWU",
    "Innovators",
    "EWU Innovators",
    "East West University",
    "EWU CSE",
    "EWU Robotics",
    "EWU Tech",
    "EWU Club",
    "Innovation",
    "Robotics",
    "Cyber Security",
    "Web Development",
    "Mobile Apps",
    "App Development",
    "Hackathon",
    "Research",
    "AI",
    "IoT",
    "Full Stack Development",
    "Software Engineering",
    "CTF",
    "EWU Innovators East West University",
    "East West University student tech community",
    "East West University programming club",
    "East West University software showcase",
  ],
  icons: {
    icon: "/images/logo-blue.png",
    shortcut: "/images/logo-blue.png",
    apple: "/images/logo-blue.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${funnelDisplay.variable} ${orbitron.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark antialiased`}
    >
      <body suppressHydrationWarning>
        <QueryProvider>
          <LenisProvider>
            {children}
            <DashboardShortcut />
            <ScrollIndicator />
            <Suspense fallback={null}>
              <FloatingContactMenu />
            </Suspense>
          </LenisProvider>
        </QueryProvider>
        <Toaster
          theme="dark"
          position="top-right"
          toastOptions={{
            style: {
              background: "#06101a",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              color: "#edf4ff",
              fontFamily: "var(--mo)",
              fontSize: "0.75rem",
            },
          }}
        />
      </body>
    </html>
  );
}
