import { describe, expect, it } from "vitest";
import {
  BANNERS_DIR,
  MODEL_SPECS,
  THUMBNAILS_DIR,
  products,
  publicImage,
} from "@/data/products";

describe("products catalog", () => {
  it("has 10 devices with unique ids and slugs", () => {
    expect(products).toHaveLength(10);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("includes the required models", () => {
    const models = new Set(products.map((p) => p.model));
    for (const model of Object.keys(MODEL_SPECS)) {
      expect(models).toContain(model);
    }
  });

  it("meets the featured and status counts", () => {
    expect(products.filter((p) => p.featured).length).toBeGreaterThanOrEqual(5);
    expect(products.filter((p) => p.status === "agotado")).toHaveLength(4);
    expect(products.filter((p) => p.status === "disponible")).toHaveLength(6);
  });

  it("keeps battery health between 84% and 98%", () => {
    for (const p of products) {
      expect(p.batteryHealth).toBeGreaterThanOrEqual(84);
      expect(p.batteryHealth).toBeLessThanOrEqual(98);
    }
  });

  it("varies storage and condition", () => {
    const storage = new Set(products.map((p) => p.storage));
    for (const s of ["128 GB", "256 GB", "512 GB"])
      expect(storage).toContain(s);
    const conditions = new Set(products.map((p) => p.condition));
    for (const c of ["Impecable", "Excelente", "Muy bueno"]) {
      expect(conditions).toContain(c);
    }
  });

  it("never labels a device as new", () => {
    for (const p of products) {
      expect(JSON.stringify(p).toLowerCase()).not.toMatch(/\bnuevo\b/);
    }
  });

  it("uses ARS prices, valid ISO dates and local images", () => {
    for (const p of products) {
      expect(p.currency).toBe("ARS");
      expect(p.price).toBeGreaterThan(0);
      expect(p.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(p.createdAt))).toBe(false);
      for (const src of [p.thumbnail, ...p.images]) {
        // Local path under /images/, URL-safe (no raw spaces).
        expect(src).toMatch(/^\/images\//);
        expect(src).not.toMatch(/\s/);
      }
      expect(p.images.length).toBeGreaterThan(0);
    }
  });

  it("has complete specs", () => {
    for (const p of products) {
      const { includes, faceId, ...textSpecs } = p.specs;
      expect(faceId).toBe(true);
      expect(includes.length).toBeGreaterThan(0);
      for (const value of Object.values(textSpecs)) expect(value).not.toBe("");
    }
  });

  it("builds encoded paths for the real photo folders", () => {
    expect(publicImage(THUMBNAILS_DIR, "iPhone 13 Pro (azul).png")).toBe(
      "/images/iPhoneSinFondo-fotos/iPhone%2013%20Pro%20(azul).png",
    );
    expect(publicImage(BANNERS_DIR, "iphone-15-negro.webp")).toBe(
      "/images/iPhoneBanners/iphone-15-negro.webp",
    );
  });

  it("keeps at least one sold-out device to test the restock flow", () => {
    expect(
      products.filter((p) => p.status === "agotado").length,
    ).toBeGreaterThanOrEqual(1);
  });
});
