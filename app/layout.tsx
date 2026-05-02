import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import RegisterModal from "./RegisterModal";
import AnimatedSectionIcons from "./AnimatedSectionIcons";
import NavRouter from "./NavRouter";
import RouteProgress from "./RouteProgress";
import NavActiveIndicator from "./NavActiveIndicator";
import FooterEnhancer from "./FooterEnhancer";

export const metadata: Metadata = {
  title: "Know Your Gut",
  description: "Know Your Gut. It Might Save Your Life.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <RegisterModal />
        <AnimatedSectionIcons />
        <NavRouter />
        <RouteProgress />
        <NavActiveIndicator />
        <FooterEnhancer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
