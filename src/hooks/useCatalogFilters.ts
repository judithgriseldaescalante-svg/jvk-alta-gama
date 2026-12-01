"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import {
  getAvailableModels,
  isPriceRangeId,
  isStorageOption,
} from "@/lib/filters";
import type {
  CatalogFiltersState,
  PriceRangeId,
  StorageOption,
} from "@/types/product";

/** Query param names shown in the URL (in Spanish, visible to users). */
export const FILTER_PARAMS = {
  model: "modelo",
  storage: "gb",
  priceRange: "precio",
  search: "q",
} as const;

export const MAX_SEARCH_LENGTH = 80;

const CATALOG_MODELS = getAvailableModels(products);

type ReadableParams = Pick<URLSearchParams, "get">;

/**
 * Turns query params into a safe filter state: unknown models or storage
 * values are ignored and the search text is length-capped.
 * Accepts "256" as well as "256 GB" for `gb`.
 */
export function parseFiltersFromParams(
  params: ReadableParams,
  allowedModels: readonly string[] = CATALOG_MODELS,
): CatalogFiltersState {
  const model = params.get(FILTER_PARAMS.model)?.trim() ?? "";
  const priceRange = params.get(FILTER_PARAMS.priceRange)?.trim() ?? "";
  const rawStorage = params.get(FILTER_PARAMS.storage)?.trim() ?? "";
  const storage = /^\d+$/.test(rawStorage) ? `${rawStorage} GB` : rawStorage;
  // Not trimmed on purpose: a controlled input must keep the space the user
  // just typed. `filterProducts` normalizes whitespace when matching.
  const search = (params.get(FILTER_PARAMS.search) ?? "").slice(
    0,
    MAX_SEARCH_LENGTH,
  );

  return {
    model: allowedModels.includes(model) ? model : null,
    storage: isStorageOption(storage) ? storage : null,
    priceRange: isPriceRangeId(priceRange) ? priceRange : null,
    search,
  };
}

/** Writes the filters into a copy of `current`, removing empty ones. */
export function buildFilterQuery(
  filters: CatalogFiltersState,
  current: string = "",
): string {
  const params = new URLSearchParams(current);
  const entries: [string, string | null][] = [
    [FILTER_PARAMS.model, filters.model],
    [FILTER_PARAMS.storage, filters.storage],
    [FILTER_PARAMS.priceRange, filters.priceRange],
    [FILTER_PARAMS.search, filters.search.slice(0, MAX_SEARCH_LENGTH)],
  ];
  for (const [key, value] of entries) {
    if (value && value.trim()) params.set(key, value);
    else params.delete(key);
  }
  return params.toString();
}

/**
 * Catalog filter state backed by the URL (`?modelo=…&gb=…&precio=…&q=…`), so filters
 * survive reloads and can be shared. Updates use `history.replaceState`,
 * which Next.js syncs with `useSearchParams` without a server round trip or
 * scroll jump.
 *
 * The component that calls this hook must be inside a `<Suspense>` boundary
 * (Next.js requirement for `useSearchParams` on prerendered pages).
 */
export function useCatalogFilters() {
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const filters = useMemo(
    () => parseFiltersFromParams(searchParams),
    [searchParams],
  );

  const updateFilters = useCallback(
    (patch: Partial<CatalogFiltersState>) => {
      if (typeof window === "undefined") return;
      const next = { ...parseFiltersFromParams(searchParams), ...patch };
      const query = buildFilterQuery(next, window.location.search);
      const url = `${pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      window.history.replaceState(null, "", url);
    },
    [pathname, searchParams],
  );

  const setModel = useCallback(
    (model: string | null) => updateFilters({ model }),
    [updateFilters],
  );
  const setStorage = useCallback(
    (storage: StorageOption | null) => updateFilters({ storage }),
    [updateFilters],
  );
  const setPriceRange = useCallback(
    (priceRange: PriceRangeId | null) => updateFilters({ priceRange }),
    [updateFilters],
  );
  const setSearch = useCallback(
    (search: string) => updateFilters({ search }),
    [updateFilters],
  );
  const resetFilters = useCallback(
    () =>
      updateFilters({
        model: null,
        storage: null,
        priceRange: null,
        search: "",
      }),
    [updateFilters],
  );

  const hasActiveFilters = Boolean(
    filters.model || filters.storage || filters.priceRange || filters.search,
  );

  return {
    filters,
    setModel,
    setStorage,
    setPriceRange,
    setSearch,
    resetFilters,
    hasActiveFilters,
  };
}
