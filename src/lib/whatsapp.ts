import type { CurrencyCode, Product } from "@/types/product";

/** Number used when `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing (local development). */
export const FALLBACK_WHATSAPP_NUMBER = "5490000000000";

const BRAND_NAME = "JVK Alta Gama";

const DEFAULT_GENERAL_MESSAGE = `¡Hola ${BRAND_NAME}! Quería hacerles una consulta sobre los iPhone disponibles.`;

/**
 * Reads the WhatsApp number from the environment and keeps digits only,
 * as required by wa.me (no "+", spaces or dashes). Falls back to a safe
 * placeholder when the variable is missing or has no usable digits.
 */
export function getWhatsAppNumber(): string {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  return digits.length >= 8 ? digits : FALLBACK_WHATSAPP_NUMBER;
}

/** Formats a price for display, e.g. `formatPrice(850000, "ARS")` → "$ 850.000". */
export function formatPrice(price: number, currency: CurrencyCode): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function toWhatsAppUrl(message: string): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

/** Pre-filled message used for a specific device. */
export function buildProductMessage(product: Product): string {
  return [
    `¡Hola ${BRAND_NAME}! Me interesa este equipo:`,
    `• Modelo: ${product.model}`,
    `• Almacenamiento: ${product.storage}`,
    `• Color: ${product.color}`,
    `• Estado: ${product.condition}`,
    `• Salud de batería: ${product.batteryHealth}%`,
    `• Precio: ${formatPrice(product.price, product.currency)}`,
    "¿Sigue disponible?",
  ].join("\n");
}

/** WhatsApp link with a pre-filled message about one device. */
export function buildWhatsAppUrl(product: Product): string {
  return toWhatsAppUrl(buildProductMessage(product));
}

/** Pre-filled message asking when a sold-out model comes back in stock. */
export function buildRestockMessage(product: Product): string {
  return [
    `¡Hola ${BRAND_NAME}! Vi que el ${product.model} (${product.storage}) está agotado.`,
    "¿Saben cuándo vuelve a ingresar uno? Me gustaría que me avisen.",
  ].join("\n");
}

/** WhatsApp link for the "próximos ingresos" button of sold-out devices. */
export function buildRestockWhatsAppUrl(product: Product): string {
  return toWhatsAppUrl(buildRestockMessage(product));
}

/** WhatsApp link for the general contact button (Footer, header, etc.). */
export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || DEFAULT_GENERAL_MESSAGE;
  return toWhatsAppUrl(message);
}
