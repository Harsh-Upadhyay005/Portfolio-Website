import type { Metadata, Viewport } from "next";
import { author, origin } from "@/lib/seo";
import { Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";
import SpiderSwing from "@/components/SpiderSwing";
import ScoutPlayer from "@/components/ScoutPlayer";
import { musicLibrary } from "@/lib/musicLibrary";
import { MusicOutletProvider } from "@/components/MusicOutlet";
import { ThemeProvider } from "@/components/ThemeProvider";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  authors: [{ name: author, url: origin }],
  title: author,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#eee4d1",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tracks = await musicLibrary();
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${nunito.variable} ${geistMono.variable} min-h-dvh overflow-x-clip bg-[var(--bg)] text-[var(--ink)] font-sans antialiased`}
      >
        <ThemeProvider>
          <MusicOutletProvider>
            {children}
            <SpiderSwing />
            <ScoutPlayer tracks={tracks} />
          </MusicOutletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
