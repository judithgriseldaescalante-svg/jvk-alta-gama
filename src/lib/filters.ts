import type {
  CatalogFiltersState,
  PriceRangeId,
  Product,
  StorageOption,
} from "@/types/product";

export const EMPTY_FILTERS: CatalogFiltersState = {
  model: null,
  storage: null,
  priceRange: null,
  search: "",
};

/** Price ranges in display order, with their Spanish labels. */
export const PRICE_RANGES: readonly { id: PriceRangeId; label: string }[] = [
  { id: "lte-500k", label: "Hasta $500.000" },
  { id: "500k-800k", label: "$500.000 – $800.000" },
  { id: "gte-800k", label: "$800.000 o más" },
];

export function isPriceRangeId(value: unknown): value is PriceRangeId {
  return PRICE_RANGES.some((range) => range.id === value);
}

/** Inclusive ARS ranges: 500.000 and 800.000 belong to two ranges each. */
export function matchesPriceRange(price: number, range: PriceRangeId): boolean {
  switch (range) {
    case "lte-500k":
      return price <= 500_000;
    case "500k-800k":
      return price >= 500_000 && price <= 800_000;
    case "gte-800k":
      return price >= 800_000;
  }
}

/** Every storage option of the contract, from smallest to largest. */
export const STORAGE_ORDER: readonly StorageOption[] = [
  "64 GB",
  "128 GB",
  "256 GB",
  "512 GB",
  "1 TB",
];

export function isStorageOption(value: unknown): value is StorageOption {
  return STORAGE_ORDER.includes(value as StorageOption);
}

export interface FilterOptions {
  /** When true, sold-out ("agotado") devices are kept. Defaults to false. */
  includeSold?: boolean;
}

/** Lowercases, removes accents and collapses whitespace. */
export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function searchableText(product: Product): string {
  return normalizeText(
    [product.model, product.storage, product.color, product.condition].join(
      " ",
    ),
  );
}

/**
 * Pure catalog filter. Combines model, storage, price range and free-text search
 * (case/accent insensitive; every word must match model, storage, color
 * or condition). Sold-out devices are hidden unless `includeSold` is set.
 */
export function filterProducts(
  products: Product[],
  filters: CatalogFiltersState,
  { includeSold = false }: FilterOptions = {},
): Product[] {
  const terms = normalizeText(filters.search).split(" ").filter(Boolean);

  return products.filter((product) => {
    if (!includeSold && product.status === "agotado") return false;
    if (filters.model && product.model !== filters.model) return false;
    if (filters.storage && product.storage !== filters.storage) return false;
    if (
      filters.priceRange &&
      !matchesPriceRange(product.price, filters.priceRange)
    ) {
      return false;
    }
    if (terms.length === 0) return true;
    const haystack = searchableText(product);
    // "128gb" should also match "128 GB".
    const compactHaystack = haystack.replace(/ /g, "");
    return terms.every(
      (term) => haystack.includes(term) || compactHaystack.includes(term),
    );
  });
}

/** Distinct models, sorted naturally ("iPhone 12 Pro" before "iPhone 13"). */
export function getAvailableModels(products: Product[]): string[] {
  return [...new Set(products.map((p) => p.model))].sort((a, b) =>
    a.localeCompare(b, "es", { numeric: true }),
  );
}

/** Distinct storage options, from smallest to largest. */
export function getAvailableStorages(products: Product[]): StorageOption[] {
  const present = new Set(products.map((p) => p.storage));
  return STORAGE_ORDER.filter((storage) => present.has(storage));
}

const byNewest = (a: Product, b: Product) =>
  b.createdAt.localeCompare(a.createdAt);

/** Cantidad de equipos del carrusel principal. */
export const FEATURED_LIMIT = 5;

/**
 * Equipos del carrusel principal: los últimos ingresos (por `createdAt`),
 * disponibles o agotados, del más nuevo al más viejo. Los agotados se
 * muestran igual para que la UI ofrezca consultar por su reingreso.
 */
export function getFeaturedProducts(
  products: Product[],
  limit: number = FEATURED_LIMIT,
): Product[] {
  return [...products].sort(byNewest).slice(0, limit);
}

/**
 * Tira superior de "últimos ingresos": todos los equipos, disponibles o
 * agotados, del más nuevo al más viejo (por `createdAt`).
 */
export function getLatestProducts(
  products: Product[],
  limit?: number,
): Product[] {
  const latest = [...products].sort(byNewest);
  return limit === undefined ? latest : latest.slice(0, limit);
}

/** Sold-out devices for the "últimos vendidos" strip, newest first. */
export function getRecentSoldProducts(
  products: Product[],
  limit?: number,
): Product[] {
  const sold = products.filter((p) => p.status === "agotado").sort(byNewest);
  return limit === undefined ? sold : sold.slice(0, limit);
}
