import Image from "next/image";
import type { ComponentType } from "react";
import { BadgeCheck, BatteryFull, MapPin } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface FooterProps {
  whatsappUrl?: string;
  instagramUrl?: string;
}

const FALLBACK_WHATSAPP_NUMBER = "5490000000000";
const FALLBACK_INSTAGRAM_URL = "https://www.instagram.com/";

// Completar `href` con el portafolio de cada dev cuando esté disponible.
const DEVELOPERS: { name: string; href?: string }[] = [
  { name: "Judith Griselda Escalante" },
  { name: "Victor Yapura Fuenzalida" },
];

const TRUST_ITEMS: {
  icon: ComponentType<{ className?: string }>;
  text: string;
}[] = [
  { icon: BadgeCheck, text: "Equipos 100% originales sin bloqueos" },
  { icon: BatteryFull, text: "Salud de batería real verificada" },
  { icon: WhatsAppIcon, text: "Atención personalizada por WhatsApp" },
];

function InstagramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ whatsappUrl, instagramUrl }: FooterProps) {
  const resolvedWhatsappUrl =
    whatsappUrl ??
    `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_NUMBER}`;
  const resolvedInstagramUrl =
    instagramUrl ||
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    FALLBACK_INSTAGRAM_URL;

  return (
    <footer className="bg-[#0F2342] pt-12 pb-28 text-white md:pb-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/images/logoJVK/LogoJVK.png"
                  alt="JVK Alta Gama"
                  width={500}
                  height={500}
                  className="size-full object-contain"
                />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                JVK Alta Gama
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-white/70">
              Venta de iPhones usados seleccionados y verificados
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              Tu compra, con confianza
            </h2>
            <ul className="mt-4 space-y-3">
              {TRUST_ITEMS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-start gap-3 text-sm text-white/80"
                >
                  <Icon
                    className="mt-0.5 size-5 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-white">
              Navegación y contacto
            </h2>
            <nav aria-label="Navegación del pie" className="mt-4">
              <ul className="flex gap-6 text-sm text-white/80">
                <li>
                  <a href="#" className="transition-colors hover:text-white">
                    Inicio
                  </a>
                </li>
                <li>
                  <a
                    href="#catalogo"
                    className="transition-colors hover:text-white"
                  >
                    Catálogo
                  </a>
                </li>
              </ul>
            </nav>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={resolvedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center gap-2 rounded-full bg-[#16A34A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
              <a
                href={resolvedInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center gap-2 rounded-full border border-white/30 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <InstagramIcon />
                Instagram
              </a>
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-white/70">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>Catamarca, Argentina · Atención a coordinar</span>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="max-w-3xl text-xs text-white/70">
            iPhone y Apple son marcas registradas de Apple Inc. JVK Alta Gama
            es un comercio independiente no afiliado a Apple.
          </p>
          <p className="mt-3 text-xs text-white/60">
            © 2026 JVK Alta Gama · Desarrollado por{" "}
            {DEVELOPERS.map((dev, index) => (
              <span key={dev.name}>
                {index > 0 && (index === DEVELOPERS.length - 1 ? " y " : ", ")}
                {dev.href ? (
                  <a
                    href={dev.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:text-white hover:underline"
                  >
                    {dev.name}
                  </a>
                ) : (
                  <span>{dev.name}</span>
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
