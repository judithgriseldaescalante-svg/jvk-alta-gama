import { describe, expect, it } from "vitest";
import { sampleProducts as products } from "./fixtures/sampleProducts";
import {
  EMPTY_FILTERS,
  filterProducts,
  getAvailableModels,
  getAvailableStorages,
  getFeaturedProducts,
  getLatestProducts,
  getRecentSoldProducts,
  matchesPriceRange,
  normalizeText,
} from "@/lib/filters";
import type { CatalogFiltersState } from "@/types/product";

const run = (
  filters: Partial<CatalogFiltersState>,
  options?: { includeSold?: boolean },
) => filterProducts(products, { ...EMPTY_FILTERS, ...filters }, options);

const ids = (list: { id: string }[]) => list.map((p) => p.id).sort();

describe("filterProducts", () => {
  it("hides sold-out devices by default and shows them on demand", () => {
    const visible = run({});
    expect(visible).toHaveLength(6);
    expect(visible.every((p) => p.status === "disponible")).toBe(true);
    expect(run({}, { includeSold: true })).toHaveLength(products.length);
  });

  it("filters by model only", () => {
    const result = run({ model: "iPhone 13 Pro" });
    expect(result).toHaveLength(1);
    expect(result[0].color).toBe("Azul Sierra");
    expect(run({ model: "iPhone 13 Pro" }, { includeSold: true })).toHaveLength(
      2,
    );
  });

  it("filters by storage only", () => {
    const result = run({ storage: "256 GB" });
    expect(result.map((p) => p.model).sort()).toEqual([
      "iPhone 13",
      "iPhone 13 Pro",
      "iPhone 14 Pro",
    ]);
  });

  it("combines model and storage", () => {
    const result = run({ model: "iPhone 13", storage: "256 GB" });
    expect(result).toHaveLength(1);
    expect(result[0].model).toBe("iPhone 13");
    expect(result[0].storage).toBe("256 GB");
  });

  it("combines model, storage and search", () => {
    expect(
      run({ model: "iPhone 14 Pro", storage: "256 GB", search: "morado" }),
    ).toHaveLength(1);
    expect(
      run({ model: "iPhone 14 Pro", storage: "256 GB", search: "azul" }),
    ).toHaveLength(0);
  });

  it("filters by price range (inclusive ARS ranges)", () => {
    expect(run({ priceRange: "lte-500k" }).map((p) => p.price)).toEqual([
      480000,
    ]);
    expect(run({ priceRange: "500k-800k" }).map((p) => p.price)).toEqual([
      720000,
    ]);
    expect(
      run({ priceRange: "500k-800k" }, { includeSold: true })
        .map((p) => p.price)
        .sort(),
    ).toEqual([600000, 650000, 720000]);
    const expensive = run({ priceRange: "gte-800k" });
    expect(expensive).toHaveLength(4);
    expect(expensive.every((p) => p.price >= 800000)).toBe(true);
  });

  it("combines price range with model and search", () => {
    expect(
      run({ model: "iPhone 14 Pro", priceRange: "gte-800k", search: "morado" }),
    ).toHaveLength(1);
    expect(run({ model: "iPhone 15", priceRange: "lte-500k" })).toEqual([]);
  });

  it("searches ignoring case and extra spaces", () => {
    const result = run({ search: "  IPHONE    14  " });
    expect(result.map((p) => p.model).sort()).toEqual([
      "iPhone 14",
      "iPhone 14 Pro",
    ]);
  });

  it("searches ignoring accents in both directions", () => {
    expect(run({ search: "pacifico" }, { includeSold: true })).toHaveLength(1);
    expect(run({ search: "PACÍFICO" }, { includeSold: true })).toHaveLength(1);
  });

  it("searches by color, condition and storage", () => {
    expect(run({ search: "grafito" })).toHaveLength(1);
    expect(run({ search: "muy bueno" }).map((p) => p.model)).toEqual([
      "iPhone 12 Pro",
    ]);
    expect(run({ search: "128gb" })).toHaveLength(3);
    expect(run({ search: "128 gb" })).toHaveLength(3);
  });

  it("returns an empty list when nothing matches", () => {
    expect(run({ model: "iPhone 15", storage: "512 GB" })).toEqual([]);
    expect(run({ search: "samsung" })).toEqual([]);
    expect(run({ model: "iPhone 99" })).toEqual([]);
    expect(
      run({ storage: "512 GB", priceRange: "lte-500k" }, { includeSold: true }),
    ).toEqual([]);
  });

  it("does not mutate the input array", () => {
    const copy = [...products];
    run({ search: "iphone" });
    getFeaturedProducts(products);
    getLatestProducts(products);
    getRecentSoldProducts(products);
    expect(products).toEqual(copy);
  });
});

describe("matchesPriceRange", () => {
  it("includes both limits in every range", () => {
    expect(matchesPriceRange(500000, "lte-500k")).toBe(true);
    expect(matchesPriceRange(500000, "500k-800k")).toBe(true);
    expect(matchesPriceRange(800000, "500k-800k")).toBe(true);
    expect(matchesPriceRange(800000, "gte-800k")).toBe(true);
  });

  it("excludes prices outside each range", () => {
    expect(matchesPriceRange(500001, "lte-500k")).toBe(false);
    expect(matchesPriceRange(499999, "500k-800k")).toBe(false);
    expect(matchesPriceRange(800001, "500k-800k")).toBe(false);
    expect(matchesPriceRange(799999, "gte-800k")).toBe(false);
  });
});

describe("normalizeText", () => {
  it("lowercases, strips accents and collapses whitespace", () => {
    expect(normalizeText("  Azul   PACÍFICO ")).toBe("azul pacifico");
  });
});

describe("catalog helpers", () => {
  it("lists models sorted naturally", () => {
    expect(getAvailableModels(products)).toEqual([
      "iPhone 12 Pro",
      "iPhone 13",
      "iPhone 13 Pro",
      "iPhone 14",
      "iPhone 14 Pro",
      "iPhone 15",
    ]);
  });

  it("lists storages from smallest to largest", () => {
    expect(getAvailableStorages(products)).toEqual([
      "128 GB",
      "256 GB",
      "512 GB",
    ]);
    expect(getAvailableStorages([])).toEqual([]);
  });

  it("returns the 5 latest arrivals for the carousel, sold out included", () => {
    const featured = getFeaturedProducts(products);
    expect(featured.map((p) => p.createdAt)).toEqual([
      "2026-11-28",
      "2026-11-27",
      "2026-11-25",
      "2026-11-24",
      "2026-11-22",
    ]);
    expect(getFeaturedProducts(products, 3)).toEqual(featured.slice(0, 3));
  });

  it("keeps sold-out devices in the carousel when they are the newest", () => {
    const soldOutNewest = {
      ...products[0],
      id: "nuevo-agotado",
      status: "agotado" as const,
      featured: false,
      createdAt: "2026-12-01",
    };
    const featured = getFeaturedProducts([...products, soldOutNewest]);
    expect(featured).toHaveLength(5);
    expect(featured[0].id).toBe("nuevo-agotado");
  });

  it("returns every product newest first, sold out included, with an optional limit", () => {
    const latest = getLatestProducts(products);
    expect(latest).toHaveLength(products.length);
    expect(latest.some((p) => p.status === "agotado")).toBe(true);
    const dates = latest.map((p) => p.createdAt);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(getLatestProducts(products, 3)).toEqual(latest.slice(0, 3));
  });

  it("returns sold devices newest first, with an optional limit", () => {
    const sold = getRecentSoldProducts(products);
    expect(sold).toHaveLength(4);
    expect(sold.every((p) => p.status === "agotado")).toBe(true);
    const dates = sold.map((p) => p.createdAt);
    expect(dates).toEqual([...dates].sort().reverse());
    expect(ids(getRecentSoldProducts(products, 2))).toEqual(
      ids(sold.slice(0, 2)),
    );
  });
});
