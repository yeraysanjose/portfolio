import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { hasLocale, locales } from "@/i18n/config";
import { jetBrainsMono, spaceGrotesk } from "@/lib/fonts";

import "../globals.css";

export const metadata: Metadata = {
  title: "Yeray San José Aguado - Portfolio",
  description:
    "Bienvenido a mi portfolio personal, donde podrás conocer más sobre mí, mis proyectos y habilidades.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await lang();
  if (!locale || !hasLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      className={`${spaceGrotesk.variable} ${jetBrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
