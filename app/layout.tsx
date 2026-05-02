import type { Metadata } from "next";
import "./globals.css";
import RibbonParallax from "./RibbonParallax";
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
        <RibbonParallax />
        <RegisterModal />
        <AnimatedSectionIcons />
        <NavRouter />
        <RouteProgress />
        <NavActiveIndicator />
        <FooterEnhancer />
      </body>
    </html>
  );
}
