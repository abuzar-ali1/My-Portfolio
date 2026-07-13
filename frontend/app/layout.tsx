import type { Metadata } from "next";
import ReactLenis from "lenis/react";
import "./globals.css";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import AskPortfolio from "./Components/AskPortfolio";
import AmbientPointer from "./Components/AmbientPointer";

export const metadata: Metadata = {
  title: "Abuzar Ali — Full Stack Engineer",
  description:
    "Full stack engineer crafting expressive, high-performance digital products with Next.js, Django, and applied AI.",
  keywords: [
    "Abuzar Ali",
    "Full Stack Engineer",
    "Next.js Developer",
    "Django Developer",
    "React Developer",
  ],
  icons: { icon: "/logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ReactLenis root options={{ lerp: 0.085, duration: 1.2, smoothWheel: true }}>
          <a
            href="#main-content"
            className="fixed left-4 top-3 z-[200] -translate-y-24 rounded-full bg-[var(--acid)] px-5 py-3 text-xs font-black uppercase tracking-wider text-[var(--ink)] transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <AmbientPointer />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <AskPortfolio />
        </ReactLenis>
      </body>
    </html>
  );
}
