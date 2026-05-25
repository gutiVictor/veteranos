import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Asociación de Veteranos - Policía Nacional y Ejército Nacional de Colombia",
  description:
    "Asociación de Veteranos de la Policía Nacional y Ejército Nacional de Colombia. Honramos y apoyamos a quienes sirvieron a la patria con honor y dignidad.",
  keywords: [
    "veteranos",
    "Policía Nacional",
    "Ejército Nacional",
    "Colombia",
    "asociación",
    "honor",
    "servicio",
  ],
  authors: [{ name: "Asociación de Veteranos de Colombia" }],
  icons: {
    icon: "/emblem.png",
  },
  openGraph: {
    title: "Asociación de Veteranos - Policía Nacional y Ejército Nacional de Colombia",
    description:
      "Honramos y apoyamos a quienes sirvieron a la patria con honor y dignidad.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
