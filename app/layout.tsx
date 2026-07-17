import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Gestor de Aulas Personal — Privacidade e Suporte",
    template: "%s — Gestor de Aulas Personal",
  },
  description:
    "Política de privacidade e suporte oficial do Gestor de Aulas Personal para macOS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
