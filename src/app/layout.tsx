import type { Metadata } from "next";
import { Geist, Geist_Mono, Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const figtree = Figtree({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://jvk-alta-gama.vercel.app";
const TITLE = "JVK Alta Gama | iPhone usados seleccionados";
const DESCRIPTION =
  "iPhone usados seleccionados y verificados: modelo, almacenamiento, estado estético y salud de batería real. Consultá y comprá por WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s · JVK Alta Gama" },
  description: DESCRIPTION,
  applicationName: "JVK Alta Gama",
  openGraph: {
    type: "website",
    siteName: "JVK Alta Gama",
    locale: "es_AR",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/images/logoJVK/LogoJVK.png", alt: "Logo de JVK Alta Gama" }],
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/logoJVK/LogoJVK.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, "font-sans", figtree.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
