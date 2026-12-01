"use client";

import Image from "next/image";
import { BatteryFull } from "lucide-react";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  whatsappUrl: string;
  instagramUrl: string;
}

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5.05-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .95.98-2.9-.2-.31A8.2 8.2 0 1 1 12.04 20.1Zm4.5-6.1c-.25-.12-1.46-.72-1.69-.8-.22-.09-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.28.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.28.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.12.16 1.73 2.64 4.2 3.7.59.26 1.05.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

const ICON_BUTTON =
  "flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2";

export function ProductCard({
  product,
  onOpenDetails,
  whatsappUrl,
  instagramUrl,
}: ProductCardProps) {
  const soldOut = product.status === "agotado";
  const src = product.images[0] ?? product.thumbnail;
  const label = `${product.model} ${product.storage}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/5] w-full bg-[#F5F5F7]">
        <Image
          src={src}
          alt={`${product.model} ${product.color}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className={`object-cover ${soldOut ? "opacity-60 grayscale" : ""}`}
        />
        <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#0F2342] shadow-sm backdrop-blur-sm">
          {product.condition}
        </span>
        {soldOut && (
          <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-[#0F2342] shadow-sm backdrop-blur-sm">
            Agotado
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg leading-tight font-semibold text-[#0F172A]">
            {product.model}
          </h3>
          <p className="text-sm text-slate-600">
            {product.storage} · {product.color}
          </p>
          <p className="flex items-center gap-1.5 text-sm text-slate-600">
            <BatteryFull aria-hidden="true" className="size-4 text-[#0F2342]" />
            <span>Batería {product.batteryHealth}%</span>
          </p>
        </div>

        <p
          className={`text-xl font-semibold ${
            soldOut ? "text-slate-500" : "text-[#0F172A]"
          }`}
        >
          {formatPrice(product.price, product.currency)}
        </p>

        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            aria-label={`Más info de ${label}`}
            className="h-10 flex-1 rounded-full bg-[#0F2342] px-4 text-sm font-semibold text-white outline-none transition-colors hover:bg-[#1A365D] focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2"
          >
            Más info
          </button>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de JVK Alta Gama"
            className={`${ICON_BUTTON} border border-slate-200 bg-white text-[#0F2342] hover:bg-[#EBF0F7]`}
          >
            <InstagramIcon className="size-5" />
          </a>
          {soldOut ? (
            <span
              aria-disabled="true"
              aria-label={`${label} agotado, consulta no disponible`}
              role="link"
              className={`${ICON_BUTTON} cursor-not-allowed bg-slate-200 text-slate-400`}
            >
              <WhatsAppIcon className="size-5" />
            </span>
          ) : (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Consultar por ${label} por WhatsApp`}
              className={`${ICON_BUTTON} bg-[#16A34A] text-white hover:bg-[#15803D]`}
            >
              <WhatsAppIcon className="size-5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
