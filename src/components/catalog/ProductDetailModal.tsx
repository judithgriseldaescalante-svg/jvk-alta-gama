"use client";

import { useState } from "react";
import Image from "next/image";
import { Dialog as DialogPrimitive } from "radix-ui";
import { BatteryFull, ChevronLeft, ChevronRight, X } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Product } from "@/types/product";

interface ProductDetailModalProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  whatsappUrl: string;
  restockWhatsappUrl?: string;
  instagramUrl?: string;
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

const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2";

function Gallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const images = product.images.length > 0 ? product.images : [product.thumbnail];
  const multiple = images.length > 1;
  const active = Math.min(index, images.length - 1);
  const alt = `${product.model} ${product.color}`;
  const go = (delta: number) =>
    setIndex((active + delta + images.length) % images.length);

  return (
    <div className="flex shrink-0 flex-col bg-[#F5F5F7] md:h-full md:min-h-0">
      <div className="relative h-52 w-full overflow-hidden sm:h-64 md:h-auto md:min-h-0 md:flex-1">
        {/* Copia difuminada del banner: el marco toma el mismo degradado */}
        <Image
          src={images[active]}
          alt=""
          aria-hidden="true"
          fill
          sizes="(max-width: 768px) 100vw, 512px"
          className="scale-125 object-fill blur-2xl"
        />
        <Image
          src={images[active]}
          alt={multiple ? `${alt} (foto ${active + 1} de ${images.length})` : alt}
          fill
          sizes="(max-width: 768px) 100vw, 512px"
          className="object-contain"
        />
        {multiple && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Foto anterior"
              className={`absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0F2342] shadow-sm backdrop-blur-sm ${FOCUS_RING}`}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Foto siguiente"
              className={`absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#0F2342] shadow-sm backdrop-blur-sm ${FOCUS_RING}`}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </div>
      {multiple && (
        <ul className="flex gap-2 overflow-x-auto p-3">
          {images.map((src, i) => (
            <li key={`${src}-${i}`} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1} de ${images.length}`}
                aria-current={i === active}
                className={`relative block size-14 overflow-hidden rounded-xl border-2 bg-white ${
                  i === active ? "border-[#0F2342]" : "border-transparent"
                } ${FOCUS_RING}`}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 rounded-2xl border border-slate-200 bg-white px-3 py-2">
      <dt className="text-xs text-slate-600">{label}</dt>
      <dd className="text-sm font-medium break-words text-[#0F172A]">{value}</dd>
    </div>
  );
}

function ModalBody({
  product,
  whatsappUrl,
  restockWhatsappUrl,
  instagramUrl,
}: Omit<ProductDetailModalProps, "product" | "open" | "onOpenChange"> & {
  product: Product;
}) {
  const soldOut = product.status === "agotado";
  const { specs } = product;
  const summary = `${product.model} ${product.storage} ${product.color}`;
  const hasDescription = product.description.trim() !== "";

  const specRows: { label: string; value: string }[] = [
    { label: "Pantalla", value: specs.screen },
    { label: "Chip", value: specs.chip },
    { label: "Cámara", value: specs.camera },
    { label: "Face ID", value: specs.faceId ? "Sí" : "No" },
    { label: "SIM", value: specs.sim },
    { label: "Conector", value: specs.connector },
  ].filter((row) => row.value.trim() !== "");

  const ctaHref = soldOut ? (restockWhatsappUrl ?? whatsappUrl) : whatsappUrl;
  const ctaLabel = soldOut
    ? "Consultar próximos ingresos de este modelo"
    : "Consultar por WhatsApp";

  return (
    <>
      <Gallery product={product} />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain scroll-smooth p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2 pr-12">
            <span className="rounded-full bg-[#EBF0F7] px-2.5 py-0.5 text-xs font-semibold text-[#0F2342]">
              {product.condition}
            </span>
            {soldOut && (
              <span className="rounded-full bg-[#EBF0F7] px-2.5 py-0.5 text-xs font-semibold text-[#0F2342]">
                Agotado
              </span>
            )}
          </div>

          <DialogTitle className="mt-3 text-2xl leading-tight font-semibold text-[#0F172A]">
            {product.model}
          </DialogTitle>
          <p className="mt-1 text-sm text-slate-600">
            {product.storage} · {product.color}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
            <BatteryFull aria-hidden="true" className="size-4 text-[#0F2342]" />
            <span>Batería {product.batteryHealth}%</span>
          </p>

          {product.conditionNotes.trim() !== "" && (
            <section className="mt-5">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Estado del equipo
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {product.conditionNotes}
              </p>
            </section>
          )}

          <section className="mt-5">
            {hasDescription && (
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Descripción
              </h3>
            )}
            <DialogDescription
              className={
                hasDescription
                  ? "mt-1 text-sm whitespace-pre-line text-slate-600"
                  : "sr-only"
              }
            >
              {hasDescription ? product.description : summary}
            </DialogDescription>
          </section>

          {specRows.length > 0 && (
            <section className="mt-5">
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Especificaciones
              </h3>
              <dl className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {specRows.map((row) => (
                  <SpecRow key={row.label} {...row} />
                ))}
              </dl>
            </section>
          )}

          {specs.includes.length > 0 && (
            <section className="mt-5">
              <h3 className="text-sm font-semibold text-[#0F172A]">Incluye</h3>
              <ul className="mt-1 list-disc pl-5 text-sm text-slate-600">
                {specs.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="shrink-0 border-t border-slate-200 bg-white px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-6">
          <p
            className={`text-2xl font-semibold ${
              soldOut ? "text-slate-500" : "text-[#0F172A]"
            }`}
          >
            {formatPrice(product.price, product.currency)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-4 py-2 text-center text-sm leading-snug font-semibold text-white transition-colors ${
                soldOut
                  ? "bg-[#0F2342] hover:bg-[#1A365D]"
                  : "bg-[#16A34A] hover:bg-[#15803D]"
              } ${FOCUS_RING}`}
            >
              <WhatsAppIcon className="size-5 shrink-0" />
              <span>{ctaLabel}</span>
            </a>
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram de JVK Alta Gama"
                className={`flex size-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F2342] transition-colors hover:bg-[#EBF0F7] ${FOCUS_RING}`}
              >
                <InstagramIcon className="size-5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export function ProductDetailModal({
  product,
  open,
  onOpenChange,
  whatsappUrl,
  restockWhatsappUrl,
  instagramUrl,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="z-50 bg-[#0F2342]/60 backdrop-blur-sm" />
        <DialogPrimitive.Content
          data-slot="product-detail-modal"
          className="fixed inset-x-0 top-auto bottom-0 z-50 flex max-h-[92dvh] w-full translate-x-0 translate-y-0 flex-col overflow-hidden rounded-t-3xl rounded-b-none border border-slate-200 bg-white text-sm text-[#0F172A] shadow-xl outline-none duration-200 data-open:animate-in data-open:fade-in-0 data-open:slide-in-from-bottom-8 data-closed:animate-out data-closed:fade-out-0 md:inset-auto md:top-1/2 md:left-1/2 md:grid md:h-[min(90dvh,42rem)] md:max-h-[90dvh] md:w-[calc(100%-2rem)] md:max-w-4xl md:-translate-x-1/2 md:-translate-y-1/2 md:grid-cols-2 md:grid-rows-[minmax(0,1fr)] md:rounded-3xl md:data-open:slide-in-from-bottom-0 md:data-open:zoom-in-95 md:data-closed:zoom-out-95"
        >
          <ModalBody
            key={product.id}
            product={product}
            whatsappUrl={whatsappUrl}
            restockWhatsappUrl={restockWhatsappUrl}
            instagramUrl={instagramUrl}
          />
          <DialogClose
            aria-label="Cerrar ficha del equipo"
            className={`absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0F2342] shadow-sm backdrop-blur-sm transition-colors hover:bg-white ${FOCUS_RING}`}
          >
            <X aria-hidden="true" className="size-5" />
          </DialogClose>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
