import type { Metadata } from "next";
import { FocusProvider } from "@/components/focus/focus-provider";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import "./globals.css";

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body"
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "FocusFlow | Adaptive productivity HUD",
  description: "Projeto autoral de produtividade com HUD unica, CSS motion e UX de alto nivel."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning className={`${body.variable} ${display.variable} antialiased`}>
        <FocusProvider>
          <div className="hud-grid" aria-hidden />
          <div className="relative z-10 min-h-screen">
            <AppShell>{children}</AppShell>
          </div>
        </FocusProvider>
      </body>
    </html>
  );
}
