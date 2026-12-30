import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../styles/globals.css";
import { Container } from "@/components/common/container";
import { Header } from "@/components/common/header";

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
        <Container>
          <Header />
          <div className="flex flex-1 items-center justify-center p-4">{children}</div>
        </Container>
      </body>
    </html>
  );
}
