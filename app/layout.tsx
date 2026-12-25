import type { Metadata, Viewport } from "next";
import { Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";
import CursorLayer from "@/components/CursorLayer";
import Scout from "@/components/Scout";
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
  title: "Harsh Upadhyay — Full-Stack Developer",
  description: "Full-Stack Developer & Data Science enthusiast building apps for the web.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eee4d1" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1c1f" },
  ],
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
          <CursorLayer />
          <MusicOutletProvider>
            {children}
            <Scout tracks={tracks} />
          </MusicOutletProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
