import { describe, expect, it } from "vitest";
import { MODEL_SPECS, products } from "@/data/products";

describe("products catalog", () => {
  it("has between 8 and 10 devices", () => {
    expect(products.length).toBeGreaterThanOrEqual(8);
    expect(products.length).toBeLessThanOrEqual(10);
  });

  it("uses unique ids", () => {
    const ids = products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("includes the required models", () => {
    const models = new Set(products.map((p) => p.model));
    for (const model of [
      "iPhone 12 Pro",
      "iPhone 13",
      "iPhone 13 Pro",
      "iPhone 14",
      "iPhone 14 Pro",
      "iPhone 15",
    ]) {
      expect(models).toContain(model);
    }
  });

  it("meets the featured and status minimums", () => {
    expect(products.filter((p) => p.featured).length).toBeGreaterThanOrEqual(5);
    expect(
      products.filter((p) => p.status === "vendido").length,
    ).toBeGreaterThanOrEqual(4);
    expect(
      products.filter((p) => p.status === "disponible").length,
    ).toBeGreaterThanOrEqual(6);
  });

  it("keeps battery health in a realistic used range (84%-98%)", () => {
    for (const p of products) {
      expect(p.batteryHealth).toBeGreaterThanOrEqual(84);
      expect(p.batteryHealth).toBeLessThanOrEqual(98);
    }
  });

  it("varies storage capacities", () => {
    const capacities = new Set(products.map((p) => p.storageGb));
    for (const gb of [128, 256, 512]) expect(capacities).toContain(gb);
  });

  it("never labels a device as new", () => {
    for (const p of products) {
      expect(JSON.stringify(p).toLowerCase()).not.toMatch(/\bnuevo\b/);
    }
  });

  it("has positive prices, images with alt text and full specs", () => {
    for (const p of products) {
      expect(p.priceUsd).toBeGreaterThan(0);
      expect(p.images.length).toBeGreaterThan(0);
      for (const img of p.images) {
        expect(img.src.startsWith("/")).toBe(true);
        expect(img.alt.length).toBeGreaterThan(0);
      }
      expect(p.specs).toEqual(MODEL_SPECS[p.model]);
      for (const value of Object.values(p.specs)) {
        expect(value).not.toBe("");
      }
    }
  });
});
