"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/types/product";

interface InteractiveCarouselProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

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

const DESKTOP_QUERY = "(min-width: 768px)";

function subscribeDesktop(onChange: () => void) {
  const mql = window.matchMedia(DESKTOP_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/**
 * `null` on the server and during hydration (both views are rendered and CSS
 * hides one); afterwards only the active breakpoint's view stays mounted, so
 * `fill` images never live inside a `display: none` branch.
 */
function useIsDesktop(): boolean | null {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => null,
  );
}

/** Banner photo shown in the carousel: first gallery image, thumbnail as fallback. */
function bannerSrc(product: Product): string {
  return product.images[0] ?? product.thumbnail;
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
  const isDesktop = useIsDesktop();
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
        {isDesktop !== false && (
          <DesktopAccordion products={featured} onSelect={onSelectProduct} />
        )}
        {isDesktop !== true && (
          <MobileSnapCarousel products={featured} onSelect={onSelectProduct} />
        )}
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
      {products.map((product, index) => (
        <DesktopCard
          key={product.id}
          eager={index === 0}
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
  eager?: boolean;
  product: Product;
  active: boolean;
  onActivate: () => void;
  onSelect: (product: Product) => void;
}

function DesktopCard({
  eager,
  product,
  active,
  onActivate,
  onSelect,
}: DesktopCardProps) {
  const reduceMotion = useReducedMotion();
  const src = bannerSrc(product);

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
            loading={eager ? "eager" : undefined}
            className="object-cover"
          />
        </motion.span>

        {/* Collapsed label */}
        <span
          aria-hidden="true"
          className={`absolute inset-x-2 bottom-5 mx-auto w-fit max-w-[calc(100%-1rem)] truncate rounded-full bg-white/85 px-3 py-1 text-center text-sm font-semibold text-[#0F172A] shadow-sm backdrop-blur-md transition-opacity duration-200 ${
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
          className="absolute bottom-5 left-5 flex w-[320px] max-w-[calc(100%-270px-2.5rem)] flex-col items-start gap-1.5 rounded-2xl bg-white/85 p-4 shadow-sm backdrop-blur-md"
        >
          <span className="w-fit rounded-full bg-[#0F2342] px-2.5 py-0.5 text-xs font-semibold text-white">
            {conditionLabel(product)}
          </span>
          <span className="text-2xl font-semibold tracking-tight text-[#0F172A]">
            {product.model}
          </span>
          <span className="text-sm text-slate-700">
            {product.storage} · {product.color}
          </span>
          <span className="mt-1 text-xl font-semibold text-[#0F172A]">
            {formatPrice(product.price, product.currency)}
          </span>
          <span className="mt-1 w-fit rounded-full bg-[#0F2342] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1A365D]">
            Ver detalle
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
        {products.map((product, index) => (
          <MobileCard
            key={product.id}
            eager={index === 0}
            product={product}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </div>
  );
}

function MobileCard({
  eager,
  product,
  onSelect,
}: {
  eager?: boolean;
  product: Product;
  onSelect: (product: Product) => void;
}) {
  const reduceMotion = useReducedMotion();
  const src = bannerSrc(product);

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
            loading={eager ? "eager" : undefined}
            className="object-cover object-[50%_55%]"
          />
        </span>
        <span className="relative m-2 flex flex-col gap-1 rounded-2xl bg-white/85 p-3 shadow-sm backdrop-blur-md">
          <span className="w-fit rounded-full bg-[#0F2342] px-2.5 py-0.5 text-xs font-semibold text-white">
            {conditionLabel(product)}
          </span>
          <span className="text-lg font-semibold text-[#0F172A]">
            {product.model}
          </span>
          <span className="text-sm text-slate-700">
            {product.storage} · {product.color}
          </span>
          <span className="mt-1 text-lg font-semibold text-[#0F172A]">
            {formatPrice(product.price, product.currency)}
          </span>
        </span>
      </motion.button>
    </motion.li>
  );
}
