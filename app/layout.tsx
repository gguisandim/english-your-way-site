import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "English / Your Way",
  description: "Aulas de inglês com uma proposta leve, criativa e direta.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
