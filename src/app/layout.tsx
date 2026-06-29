import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Ecosistema de Innovación · CECyTE Maker",
  description: "Ecosistema de innovación integral diseñado para detonar el talento tecnológico y el desarrollo de nuestros estudiantes en todos los planteles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${outfit.variable} antialiased`}>
        <div className="ambient-glow"></div>
        {children}
      </body>
    </html>
  );
}
