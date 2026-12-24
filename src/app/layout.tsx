import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Barber PRO",
  description: "A barbearia mais profissional da região.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={`${geistSans.variable} ${geistMono.variable} dark antialiased`} lang="pt-BR">
      <body className="h-dvh w-screen">
        <main className="flex size-full flex-col">
          <header className="sticky top-0 z-99 flex w-full items-center border-secondary border-b bg-background/80 p-4 backdrop-blur-xs will-change-[backgrop-filter]">
            <Image alt="Barber Pro" height={32} preload quality={100} src="/logo.png" width={131} />
          </header>

          <section className="flex flex-1 items-center justify-center p-4">{children}</section>
        </main>
      </body>
    </html>
  );
}
