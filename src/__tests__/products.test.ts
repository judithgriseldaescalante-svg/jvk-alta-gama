import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  BANNERS_DIR,
  MODEL_SPECS,
  THUMBNAILS_DIR,
  products,
  publicImage,
  slugify,
} from "@/data/products";
import { getFeaturedProducts, getLatestProducts } from "@/lib/filters";

/** Convierte una URL pública ("/images/x%20y.png") en la ruta real dentro de `public/`. */
const publicFile = (src: string) =>
  join(process.cwd(), "public", decodeURIComponent(src));

describe("catálogo real", () => {
  it("tiene 24 equipos con id y slug únicos", () => {
    expect(products).toHaveLength(24);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
  });

  it("solo define specs de modelos que están en el catálogo", () => {
    const models = new Set(products.map((p) => p.model));
    expect([...models].sort()).toEqual(Object.keys(MODEL_SPECS).sort());
  });

  it("respeta los estados del listado", () => {
    const available = products.filter((p) => p.status === "disponible");
    expect(available.map((p) => p.model)).toEqual(["iPhone 15 Pro"]);
    expect(products.filter((p) => p.status === "agotado")).toHaveLength(23);
  });

  it("mantiene valores válidos de batería, estado y precio", () => {
    for (const p of products) {
      expect(p.batteryHealth).toBeGreaterThan(0);
      expect(p.batteryHealth).toBeLessThanOrEqual(100);
      expect(["Impecable", "Excelente", "Muy bueno"]).toContain(p.condition);
      expect(p.currency).toBe("ARS");
      expect(p.price).toBeGreaterThan(0);
    }
  });

  it("usa fechas ISO únicas para ordenar los últimos ingresos", () => {
    for (const p of products) {
      expect(p.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(p.createdAt))).toBe(false);
    }
    expect(new Set(products.map((p) => p.createdAt)).size).toBe(
      products.length,
    );
  });

  it("nunca etiqueta un equipo como nuevo", () => {
    for (const p of products) {
      expect(JSON.stringify(p).toLowerCase()).not.toMatch(/\bnuevo\b/);
    }
  });

  it("apunta a imágenes que existen en public/images", () => {
    for (const p of products) {
      expect(p.images.length).toBeGreaterThan(0);
      for (const src of p.images) {
        expect(src.startsWith(`${BANNERS_DIR}/`)).toBe(true);
      }
      for (const src of [p.thumbnail, ...p.images]) {
        expect(src).not.toMatch(/\s/);
        expect(existsSync(publicFile(src)), src).toBe(true);
      }
    }
  });

  it("usa un recorte PNG sin fondo propio en cada equipo", () => {
    for (const p of products) {
      expect(p.thumbnail.startsWith(`${THUMBNAILS_DIR}/`)).toBe(true);
      expect(p.thumbnail).toMatch(/\.png$/);
    }
    expect(new Set(products.map((p) => p.thumbnail)).size).toBe(
      products.length,
    );
  });

  it("muestra en el carrusel los 5 últimos ingresos, aunque estén agotados", () => {
    expect(getFeaturedProducts(products).map((p) => p.model)).toEqual([
      "iPhone 15 Pro",
      "iPhone 14 Pro Max",
      "iPhone 14 Pro",
      "iPhone 12 Pro",
      "iPhone 12 Pro Max",
    ]);
  });

  it("muestra en la tira de últimos ingresos los 10 más nuevos, aunque estén agotados", () => {
    const latest = getLatestProducts(products, 10);
    expect(latest).toHaveLength(10);
    expect(latest[0].model).toBe("iPhone 15 Pro");
    expect(latest.filter((p) => p.status === "agotado")).toHaveLength(9);
  });

  it("tiene specs completas", () => {
    for (const p of products) {
      const { includes, faceId, ...textSpecs } = p.specs;
      expect(faceId).toBe(true);
      expect(Array.isArray(includes)).toBe(true);
      for (const value of Object.values(textSpecs)) expect(value).not.toBe("");
    }
  });

  it("arma rutas codificadas para las carpetas de fotos", () => {
    expect(publicImage(THUMBNAILS_DIR, "iPhone 15 Pro.png")).toBe(
      "/images/iPhoneSinFondo-fotos/iPhone%2015%20Pro.png",
    );
    expect(publicImage(BANNERS_DIR, "25.webp")).toBe(
      "/images/iPhoneBanners/25.webp",
    );
  });

  it("genera slugs legibles sin acentos", () => {
    expect(slugify("iPhone 12 Pro", "128 GB", "Azul Pacífico")).toBe(
      "iphone-12-pro-128-azul-pacifico",
    );
  });

  it("deja al menos un equipo agotado para probar el flujo de reingreso", () => {
    expect(
      products.filter((p) => p.status === "agotado").length,
    ).toBeGreaterThanOrEqual(1);
  });
});
