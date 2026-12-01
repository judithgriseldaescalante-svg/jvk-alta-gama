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
        params("modelo=iPhone+13+Pro&gb=256+GB&q=azul"),
      ),
    ).toEqual({ model: "iPhone 13 Pro", storage: "256 GB", search: "azul" });
  });

  it("accepts gb as a bare number", () => {
    expect(parseFiltersFromParams(params("gb=512")).storage).toBe("512 GB");
  });

  it("ignores unknown or malicious values", () => {
    expect(
      parseFiltersFromParams(
        params("modelo=<script>alert(1)</script>&gb=999&q="),
      ),
    ).toEqual({ model: null, storage: null, search: "" });
  });

  it("caps the search length", () => {
    const long = "a".repeat(500);
    expect(parseFiltersFromParams(params(`q=${long}`)).search).toHaveLength(80);
  });
});

describe("buildFilterQuery", () => {
  it("removes empty filters and keeps unrelated params", () => {
    const query = buildFilterQuery(
      { model: null, storage: "128 GB", search: "" },
      "?utm=ig&modelo=iPhone+15&q=x",
    );
    const result = params(query);
    expect(result.get("utm")).toBe("ig");
    expect(result.get("gb")).toBe("128 GB");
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

    const url = new URL(window.location.href);
    expect(url.searchParams.get("modelo")).toBe("iPhone 14");
    expect(url.searchParams.get("gb")).toBe("128 GB");
    expect(url.searchParams.get("q")).toBe("morado");
    expect(url.searchParams.get("utm")).toBe("ig");
    expect(url.hash).toBe("#catalogo");
    expect(result.current.filters).toEqual({
      model: "iPhone 14",
      storage: "128 GB",
      search: "morado",
    });
  });

  it("resetFilters clears only the filter params", () => {
    const { result, rerender } = renderHook(() => useCatalogFilters());
    act(() => result.current.setModel(null));
    rerender();
    act(() => result.current.resetFilters());
    rerender();

    expect(window.location.search).toBe("?utm=ig");
    expect(result.current.hasActiveFilters).toBe(false);
  });
});
