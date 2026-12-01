import type {
  CatalogFiltersState,
  Product,
  StorageOption,
} from "@/types/product";

export const EMPTY_FILTERS: CatalogFiltersState = {
  model: null,
  storage: null,
  search: "",
};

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
 * Pure catalog filter. Combines model, storage and free-text search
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

/**
 * Products for the main carousel: featured ones, available first and then
 * newest first. Sold-out featured devices stay at the end (shown with the
 * "Agotado" badge).
 */
export function getFeaturedProducts(products: Product[]): Product[] {
  return products
    .filter((p) => p.featured)
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "disponible" ? -1 : 1;
      return byNewest(a, b);
    });
}

/** Sold-out devices for the "últimos vendidos" strip, newest first. */
export function getRecentSoldProducts(
  products: Product[],
  limit?: number,
): Product[] {
  const sold = products.filter((p) => p.status === "agotado").sort(byNewest);
  return limit === undefined ? sold : sold.slice(0, limit);
}
