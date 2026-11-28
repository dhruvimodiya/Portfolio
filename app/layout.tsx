import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import ScrollProgress from "@/components/ui/ScrollProgress";
import MotionToggle from "@/components/ui/MotionToggle";
import SplashScreen from "@/components/ui/SplashScreen";

/* ── Viewport ── */
export const viewport: Viewport = {
  themeColor: "#030303",
};

/* ── Metadata ── */
export const metadata: Metadata = {
  title: "Dhruvi Modiya | Frontend Engineer",
  description:
    "Frontend Engineer with nearly 2 years of experience building scalable SaaS applications using React.js, Next.js, and TypeScript. Specializing in reusable UI architecture, complex state management, and responsive web experiences.",
  metadataBase: new URL("https://dhruvi.dev"),
  openGraph: {
    title: "Dhruvi Modiya | Frontend Engineer",
    description:
      "Frontend Engineer building scalable SaaS applications using React.js, Next.js, and TypeScript.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhruvi Modiya | Frontend Engineer",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <MotionProvider>
          <LenisProvider>
            {/* Accessibility */}
            <a className="skip-link" href="#main">
              Skip to content
            </a>

            {/* Global chrome */}
            <ScrollProgress />
            <MotionToggle />

            {/* Curtain splash — plays once on load */}
            <SplashScreen />

            {children}
          </LenisProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
