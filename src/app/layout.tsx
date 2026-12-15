import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const heading = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sonriendo | Clínica Dental en Aguascalientes",
  description:
    "Clínica dental Sonriendo de la Dra. Elsa Jazmin Hernández Martínez en Aguascalientes. Limpiezas, endodoncia, resinas, extracciones y urgencias dentales. Aquí comienza tu mejor sonrisa.",
  keywords: [
    "dentista Aguascalientes",
    "clínica dental Aguascalientes",
    "endodoncia Aguascalientes",
    "limpieza dental",
    "urgencias dentales",
    "Dra. Elsa Jazmin Hernández Martínez",
    "Sonriendo dental",
  ],
  openGraph: {
    title: "Sonriendo | Clínica Dental en Aguascalientes",
    description:
      "Aquí comienza tu mejor sonrisa. Atención dental elegante, cálida y profesional.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${heading.variable} ${body.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        {children}
      </body>
    </html>
  );
}
