"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/types/product";

interface InteractiveCarouselProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

type Tone = "light" | "dark";

const TONE_CLASSES: Record<
  Tone,
  { title: string; meta: string; badge: string; cta: string }
> = {
  // Light backdrop (white bottom of the banner): dark text
  light: {
    title: "text-[#0F172A]",
    meta: "text-slate-700",
    badge: "bg-[#0F2342] text-white",
    cta: "bg-[#0F2342] text-white hover:bg-[#1A365D]",
  },
  // Dark backdrop: light text
  dark: {
    title: "text-white",
    meta: "text-slate-200",
    badge: "bg-[#EBF0F7] text-[#0F2342]",
    cta: "bg-white text-[#0F2342] hover:bg-[#EBF0F7]",
  },
};

function formatPrice(price: number, currency: string): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function conditionLabel(product: Product): string {
  return `${product.condition} · ${product.batteryHealth}%`;
}

/** Banner photo shown in the carousel: first gallery image, thumbnail as fallback. */
function bannerSrc(product: Product): string {
  return product.images[0] ?? product.thumbnail;
}

/**
 * Samples the bottom strip of the banner (where the text sits) and returns
 * whether the backdrop is light or dark, so text can switch colour to stay legible.
 * Defaults to "light" (the banners fade to white at the bottom) until measured.
 */
function useBackdropTone(src: string): Tone {
  const [measured, setMeasured] = useState<{ src: string; tone: Tone } | null>(
    null,
  );

  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => {
      try {
        const size = 24;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, size, size);
        // Bottom 30% of the image
        const startRow = Math.floor(size * 0.7);
        const { data } = ctx.getImageData(0, startRow, size, size - startRow);
        let sum = 0;
        for (let i = 0; i < data.length; i += 4) {
          sum +=
            (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) /
            255;
        }
        const luminance = sum / (data.length / 4);
        if (!cancelled)
          setMeasured({ src, tone: luminance > 0.5 ? "light" : "dark" });
      } catch {
        // Canvas unavailable: keep the default tone.
      }
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return measured?.src === src ? measured.tone : "light";
}

/** Blurred, vertically stretched copy of the banner: the frame matches its gradient. */
function BannerBackdrop({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      fill
      sizes="(max-width: 768px) 72vw, 50vw"
      className="scale-125 object-fill blur-2xl"
    />
  );
}

export function InteractiveCarousel({
  products,
  onSelectProduct,
}: InteractiveCarouselProps) {
  const featured = useMemo(
    () => products.filter((p) => p.featured && p.status === "disponible"),
    [products],
  );

  if (featured.length === 0) return null;

  return (
    <section aria-label="Equipos destacados" className="bg-[#F5F5F7]">
      <div className="mx-auto max-w-7xl overflow-hidden px-4 py-8 md:py-12">
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-[#0F172A] md:mb-6 md:text-3xl">
          Destacados
        </h2>
        <DesktopAccordion products={featured} onSelect={onSelectProduct} />
        <MobileSnapCarousel products={featured} onSelect={onSelectProduct} />
      </div>
    </section>
  );
}

interface ViewProps {
  products: Product[];
  onSelect: (product: Product) => void;
}

function DesktopAccordion({ products, onSelect }: ViewProps) {
  const [activeId, setActiveId] = useState(products[0].id);
  // The active id may disappear if the product list changes.
  const currentId = products.some((p) => p.id === activeId)
    ? activeId
    : products[0].id;

  return (
    <ul className="hidden h-[480px] gap-3 md:flex">
      {products.map((product) => (
        <DesktopCard
          key={product.id}
          product={product}
          active={product.id === currentId}
          onActivate={() => setActiveId(product.id)}
          onSelect={onSelect}
        />
      ))}
    </ul>
  );
}

interface DesktopCardProps {
  product: Product;
  active: boolean;
  onActivate: () => void;
  onSelect: (product: Product) => void;
}

function DesktopCard({
  product,
  active,
  onActivate,
  onSelect,
}: DesktopCardProps) {
  const reduceMotion = useReducedMotion();
  const src = bannerSrc(product);
  const tone = TONE_CLASSES[useBackdropTone(src)];

  return (
    <motion.li
      initial={false}
      animate={{ flexGrow: active ? 4 : 1 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { type: "spring", stiffness: 260, damping: 32 }
      }
      style={{ flexBasis: 0, minWidth: 0 }}
      className="relative"
      onMouseEnter={onActivate}
    >
      <button
        type="button"
        onClick={() => onSelect(product)}
        onFocus={onActivate}
        aria-label={`Ver detalle de ${product.model} ${product.storage}`}
        className="relative block size-full overflow-hidden rounded-3xl bg-white text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2"
      >
        <BannerBackdrop src={src} />

        {/* Fixed-size 9:16 banner anchored right: never rescales while the card
            resizes. Collapsed cards shift it so its centre stays visible. */}
        <motion.span
          initial={false}
          animate={{ x: active ? 0 : 50 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 260, damping: 32 }
          }
          className="absolute inset-y-0 right-0 block w-[270px]"
        >
          <Image
            src={src}
            alt={`${product.model} ${product.color}`}
            fill
            sizes="270px"
            className="object-cover"
          />
        </motion.span>

        {/* Collapsed label */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-5 truncate px-4 text-center text-sm font-semibold transition-opacity duration-200 ${tone.title} ${
            active ? "opacity-0" : "opacity-100"
          }`}
        >
          {product.model}
        </span>

        {/* Expanded content: fixed width, revealed with opacity only */}
        <motion.span
          initial={false}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 8 }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
            delay: active && !reduceMotion ? 0.12 : 0,
          }}
          className="absolute bottom-5 left-5 flex w-[320px] flex-col gap-1.5"
        >
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}
          >
            {conditionLabel(product)}
          </span>
          <span
            className={`text-2xl font-semibold tracking-tight ${tone.title}`}
          >
            {product.model}
          </span>
          <span className={`text-sm ${tone.meta}`}>
            {product.storage} · {product.color}
          </span>
          <span className="mt-1 flex items-center justify-between gap-3">
            <span className={`text-xl font-semibold ${tone.title}`}>
              {formatPrice(product.price, product.currency)}
            </span>
            <span
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${tone.cta}`}
            >
              Ver detalle
            </span>
          </span>
        </motion.span>
      </button>
    </motion.li>
  );
}

function MobileSnapCarousel({ products, onSelect }: ViewProps) {
  return (
    <div className="-mx-4 md:hidden">
      <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {products.map((product) => (
          <MobileCard key={product.id} product={product} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  );
}

function MobileCard({
  product,
  onSelect,
}: {
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const reduceMotion = useReducedMotion();
  const src = bannerSrc(product);
  const tone = TONE_CLASSES[useBackdropTone(src)];

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="w-[72vw] max-w-[300px] shrink-0 snap-center"
    >
      <motion.button
        type="button"
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        onClick={() => onSelect(product)}
        aria-label={`Ver detalle de ${product.model} ${product.storage}`}
        className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white text-left outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342]"
      >
        <BannerBackdrop src={src} />
        <span className="relative block aspect-[4/5] w-full">
          <Image
            src={src}
            alt={`${product.model} ${product.color}`}
            fill
            sizes="(max-width: 768px) 72vw, 300px"
            className="object-cover object-[50%_55%]"
          />
        </span>
        <span className="relative flex flex-col gap-1 p-4">
          <span
            className={`w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${tone.badge}`}
          >
            {conditionLabel(product)}
          </span>
          <span className={`text-lg font-semibold ${tone.title}`}>
            {product.model}
          </span>
          <span className={`text-sm ${tone.meta}`}>
            {product.storage} · {product.color}
          </span>
          <span className={`mt-1 text-lg font-semibold ${tone.title}`}>
            {formatPrice(product.price, product.currency)}
          </span>
        </span>
      </motion.button>
    </motion.li>
  );
}
