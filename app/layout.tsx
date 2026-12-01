import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "JagX & Jrilicense — Build real things",
    template: "%s · JagX & Jrilicense",
  },
  description:
    "A build platform for engineers, fabricators, roboticists and car builders: design, plan, source parts and assemble real physical things — robots, vehicles, welded frames, electronics and mechanical assemblies.",
  keywords: [
    "engineering",
    "fabrication",
    "robotics",
    "welding",
    "chassis",
    "BOM",
    "assembly",
    "build platform",
  ],
  authors: [{ name: "JagX & Jrilicense" }],
  openGraph: {
    title: "JagX & Jrilicense — Build real things",
    description:
      "From idea to assembled object: design, parts, assembly steps and build documentation for real physical builds.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#06080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-ink-950 font-sans antialiased">
        <div className="pointer-events-none fixed inset-0 -z-10 bg-grid opacity-[0.55]" />
        <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgba(255,122,26,0.10),transparent_70%)]" />
        <SiteHeader />
        <main className="mx-auto w-full max-w-7xl px-5 pb-24 pt-8 sm:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
