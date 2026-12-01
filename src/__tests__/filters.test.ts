import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  EMPTY_FILTERS,
  filterProducts,
  getAvailableModels,
  getAvailableStorages,
  getFeaturedProducts,
  getRecentSoldProducts,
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
  });

  it("does not mutate the input array", () => {
    const copy = [...products];
    run({ search: "iphone" });
    getFeaturedProducts(products);
    getRecentSoldProducts(products);
    expect(products).toEqual(copy);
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

  it("returns featured products with available ones first", () => {
    const featured = getFeaturedProducts(products);
    expect(featured.length).toBeGreaterThanOrEqual(5);
    expect(featured.every((p) => p.featured)).toBe(true);
    const firstSold = featured.findIndex((p) => p.status === "agotado");
    if (firstSold !== -1) {
      expect(
        featured.slice(firstSold).every((p) => p.status === "agotado"),
      ).toBe(true);
    }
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
