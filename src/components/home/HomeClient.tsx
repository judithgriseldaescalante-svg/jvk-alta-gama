"use client";

import { useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { products } from "@/data/products";
import { useCatalogFilters } from "@/hooks/useCatalogFilters";
import {
  filterProducts,
  getAvailableModels,
  getAvailableStorages,
  getFeaturedProducts,
  getLatestProducts,
} from "@/lib/filters";
import {
  buildGeneralWhatsAppUrl,
  buildRestockWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import type { Product } from "@/types/product";
import { CatalogFilters } from "@/components/catalog/CatalogFilters";
import { ProductCard } from "@/components/catalog/ProductCard";
import { ProductDetailModal } from "@/components/catalog/ProductDetailModal";
import { InteractiveCarousel } from "@/components/home/InteractiveCarousel";
import { LatestArrivalsStrip } from "@/components/home/LatestArrivalsStrip";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileNavPill } from "@/components/layout/MobileNavPill";

const FALLBACK_INSTAGRAM_URL = "https://www.instagram.com/";
const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL || FALLBACK_INSTAGRAM_URL;

const MODELS = getAvailableModels(products);
const STORAGES = getAvailableStorages(products);
const LATEST = getLatestProducts(products, 10);
const FEATURED = getFeaturedProducts(products);

function scrollToCatalog() {
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

export function HomeClient() {
  const {
    filters,
    setModel,
    setStorage,
    setPriceRange,
    setSearch,
    resetFilters,
  } = useCatalogFilters();
  const [selected, setSelected] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const results = useMemo(
    () => filterProducts(products, filters, { includeSold: true }),
    [filters],
  );

  const generalWhatsappUrl = buildGeneralWhatsAppUrl();

  function openProduct(product: Product) {
    setSelected(product);
    setModalOpen(true);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F5F5F7]">
      <Header
        searchValue={filters.search}
        onSearchChange={setSearch}
        onSearchSubmit={scrollToCatalog}
        whatsappUrl={generalWhatsappUrl}
      />

      <main className="flex-1">
        <LatestArrivalsStrip products={LATEST} onSelectProduct={openProduct} />
        <InteractiveCarousel products={FEATURED} onSelectProduct={openProduct} />

        <section
          id="catalogo"
          aria-labelledby="catalogo-title"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pt-4 pb-12 md:pb-16"
        >
          <h2
            id="catalogo-title"
            className="mb-4 text-xl font-semibold tracking-tight text-[#0F172A] md:mb-6 md:text-3xl"
          >
            Catálogo
          </h2>
          <CatalogFilters
            availableModels={MODELS}
            availableStorages={STORAGES}
            filters={filters}
            onModelChange={setModel}
            onStorageChange={setStorage}
            onPriceRangeChange={setPriceRange}
            onResetFilters={resetFilters}
            totalResults={results.length}
          />

          {results.length > 0 ? (
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((product) => (
                <li key={product.id} className="flex">
                  <ProductCard
                    product={product}
                    onOpenDetails={openProduct}
                    whatsappUrl={
                      product.status === "agotado"
                        ? buildRestockWhatsAppUrl(product)
                        : buildWhatsAppUrl(product)
                    }
                    instagramUrl={INSTAGRAM_URL}
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center">
              <SearchX className="size-10 text-slate-500" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-[#0F172A]">
                Sin resultados
              </h3>
              <p className="max-w-sm text-sm text-slate-600">
                No encontramos equipos con esos filtros. Probá con otra
                búsqueda o limpiá los filtros.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-1 h-10 rounded-full bg-[#0F2342] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1A365D] focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                Limpiar filtros
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer whatsappUrl={generalWhatsappUrl} instagramUrl={INSTAGRAM_URL} />

      <ProductDetailModal
        product={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
        whatsappUrl={selected ? buildWhatsAppUrl(selected) : generalWhatsappUrl}
        restockWhatsappUrl={
          selected ? buildRestockWhatsAppUrl(selected) : undefined
        }
        instagramUrl={INSTAGRAM_URL}
      />

      <MobileNavPill
        searchValue={filters.search}
        onSearchChange={setSearch}
        onSearchSubmit={scrollToCatalog}
      />
    </div>
  );
}
