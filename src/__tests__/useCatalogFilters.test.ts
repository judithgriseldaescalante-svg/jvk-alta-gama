import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildFilterQuery,
  parseFiltersFromParams,
  useCatalogFilters,
} from "@/hooks/useCatalogFilters";

// Minimal stand-in for Next.js: the URL in jsdom is the source of truth.
vi.mock("next/navigation", () => ({
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const params = (query: string) => new URLSearchParams(query);

describe("parseFiltersFromParams", () => {
  it("reads valid modelo, gb and q values", () => {
    expect(
      parseFiltersFromParams(
        params("modelo=iPhone+13+Pro&gb=256+GB&precio=gte-800k&q=azul"),
      ),
    ).toEqual({
      model: "iPhone 13 Pro",
      storage: "256 GB",
      priceRange: "gte-800k",
      search: "azul",
    });
  });

  it("accepts gb as a bare number", () => {
    expect(parseFiltersFromParams(params("gb=512")).storage).toBe("512 GB");
  });

  it("ignores unknown or malicious values", () => {
    expect(
      parseFiltersFromParams(
        params("modelo=<script>alert(1)</script>&gb=999&precio=gratis&q="),
      ),
    ).toEqual({ model: null, storage: null, priceRange: null, search: "" });
  });

  it("caps the search length", () => {
    const long = "a".repeat(500);
    expect(parseFiltersFromParams(params(`q=${long}`)).search).toHaveLength(80);
  });
});

describe("buildFilterQuery", () => {
  it("removes empty filters and keeps unrelated params", () => {
    const query = buildFilterQuery(
      { model: null, storage: "128 GB", priceRange: "lte-500k", search: "" },
      "?utm=ig&modelo=iPhone+15&q=x",
    );
    const result = params(query);
    expect(result.get("utm")).toBe("ig");
    expect(result.get("gb")).toBe("128 GB");
    expect(result.get("precio")).toBe("lte-500k");
    expect(result.has("modelo")).toBe(false);
    expect(result.has("q")).toBe(false);
  });
});

describe("useCatalogFilters", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/?modelo=iPhone+14&utm=ig#catalogo");
  });

  it("reads the initial state from the URL", () => {
    const { result } = renderHook(() => useCatalogFilters());
    expect(result.current.filters).toEqual({
      model: "iPhone 14",
      storage: null,
      priceRange: null,
      search: "",
    });
    expect(result.current.hasActiveFilters).toBe(true);
  });

  it("writes setters to the URL, keeping other params and the hash", () => {
    const { result, rerender } = renderHook(() => useCatalogFilters());

    act(() => result.current.setStorage("128 GB"));
    rerender();
    act(() => result.current.setSearch("morado"));
    rerender();
    act(() => result.current.setPriceRange("gte-800k"));
    rerender();

    const url = new URL(window.location.href);
    expect(url.searchParams.get("modelo")).toBe("iPhone 14");
    expect(url.searchParams.get("gb")).toBe("128 GB");
    expect(url.searchParams.get("q")).toBe("morado");
    expect(url.searchParams.get("precio")).toBe("gte-800k");
    expect(url.searchParams.get("utm")).toBe("ig");
    expect(url.hash).toBe("#catalogo");
    expect(result.current.filters).toEqual({
      model: "iPhone 14",
      storage: "128 GB",
      priceRange: "gte-800k",
      search: "morado",
    });
  });

  it("resetFilters clears only the filter params", () => {
    const { result, rerender } = renderHook(() => useCatalogFilters());
    act(() => result.current.setPriceRange("500k-800k"));
    rerender();
    expect(result.current.filters.priceRange).toBe("500k-800k");
    act(() => result.current.setModel(null));
    rerender();
    act(() => result.current.resetFilters());
    rerender();

    expect(window.location.search).toBe("?utm=ig");
    expect(result.current.hasActiveFilters).toBe(false);
  });
});
