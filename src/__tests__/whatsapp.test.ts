import { afterEach, describe, expect, it, vi } from "vitest";
import { products } from "@/data/products";
import {
  FALLBACK_WHATSAPP_NUMBER,
  buildGeneralWhatsAppUrl,
  buildRestockWhatsAppUrl,
  buildWhatsAppUrl,
  formatPrice,
} from "@/lib/whatsapp";
import type { Product } from "@/types/product";

const parse = (url: string) => {
  const parsed = new URL(url);
  return {
    origin: parsed.origin,
    number: parsed.pathname.slice(1),
    keys: [...parsed.searchParams.keys()],
    text: parsed.searchParams.get("text") ?? "",
  };
};

const product = products.find((p) => p.status === "disponible") as Product;

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("formatPrice", () => {
  it("formats ARS with thousands separators and no decimals", () => {
    const formatted = formatPrice(850000, "ARS");
    expect(formatted).toContain("$");
    expect(formatted).toMatch(/850\.000$/);
    expect(formatted).not.toContain(",");
  });
});

describe("buildWhatsAppUrl", () => {
  it("points to wa.me with the configured number (digits only)", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "+54 9 383 434-389");
    const { origin, number } = parse(buildWhatsAppUrl(product));
    expect(origin).toBe("https://wa.me");
    expect(number).toBe("549383434389");
  });

  it("falls back to a safe number when the env var is missing or invalid", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "");
    expect(parse(buildWhatsAppUrl(product)).number).toBe(
      FALLBACK_WHATSAPP_NUMBER,
    );
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "abc");
    expect(parse(buildWhatsAppUrl(product)).number).toBe(
      FALLBACK_WHATSAPP_NUMBER,
    );
  });

  it("includes brand, model, storage, condition, battery and price", () => {
    const { text } = parse(buildWhatsAppUrl(product));
    expect(text).toContain("JVK Alta Gama");
    expect(text).toContain(product.model);
    expect(text).toContain(product.storage);
    expect(text).toContain(product.color);
    expect(text).toContain(product.condition);
    expect(text).toContain(`${product.batteryHealth}%`);
    expect(text).toContain(formatPrice(product.price, product.currency));
  });

  it("encodes special characters so the URL stays a single text param", () => {
    const tricky: Product = {
      ...product,
      color: "Rosa & Oro #1 ?x=1 ñ",
    };
    const url = buildWhatsAppUrl(tricky);
    const { keys, text } = parse(url);

    expect(keys).toEqual(["text"]);
    expect(text).toContain("Rosa & Oro #1 ?x=1 ñ");
    expect(url).not.toMatch(/[ #ñ¡•\n]/);
    expect(url.split("?")).toHaveLength(2);
    expect(url).toContain("%26"); // &
    expect(url).toContain("%23"); // #
    expect(url).toContain("%0A"); // line breaks
  });
});

describe("buildRestockWhatsAppUrl", () => {
  const soldOut = products.find((p) => p.status === "agotado") as Product;

  it("asks when that model and storage come back in stock", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "549383434389");
    const { origin, number, keys, text } = parse(
      buildRestockWhatsAppUrl(soldOut),
    );
    expect(origin).toBe("https://wa.me");
    expect(number).toBe("549383434389");
    expect(keys).toEqual(["text"]);
    expect(text).toContain("JVK Alta Gama");
    expect(text).toContain(`${soldOut.model} (${soldOut.storage})`);
    expect(text).toMatch(/agotado/i);
    expect(text).toMatch(/vuelve a ingresar/i);
  });

  it("encodes special characters", () => {
    const url = buildRestockWhatsAppUrl({
      ...soldOut,
      model: "iPhone 13 Pro & Max #2",
    });
    expect(url).not.toMatch(/[ #¡¿\n]/);
    expect(url).toContain("%26");
    expect(parse(url).text).toContain("iPhone 13 Pro & Max #2");
  });
});

describe("buildGeneralWhatsAppUrl", () => {
  it("uses a default message mentioning the brand", () => {
    const { text } = parse(buildGeneralWhatsAppUrl());
    expect(text).toContain("JVK Alta Gama");
  });

  it("uses the custom message when given and ignores blank ones", () => {
    expect(parse(buildGeneralWhatsAppUrl("Hola, ¿hacen envíos?")).text).toBe(
      "Hola, ¿hacen envíos?",
    );
    expect(parse(buildGeneralWhatsAppUrl("   ")).text).toContain(
      "JVK Alta Gama",
    );
  });
});
