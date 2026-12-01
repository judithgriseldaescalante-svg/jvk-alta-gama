export type ProductCondition = "Impecable" | "Excelente" | "Muy bueno";

export type StorageOption = "64 GB" | "128 GB" | "256 GB" | "512 GB" | "1 TB";

export type ProductStatus = "disponible" | "agotado";

export type CurrencyCode = "ARS";

export interface ProductSpecs {
  screen: string;
  chip: string;
  camera: string;
  faceId: boolean;
  sim: string;
  connector: string;
  includes: string[];
}

export interface Product {
  id: string;
  slug: string;
  model: string; // Ej: "iPhone 13 Pro"
  storage: StorageOption;
  color: string;
  batteryHealth: number; // Porcentaje real (ej: 92)
  condition: ProductCondition;
  conditionNotes: string; // Detalle estético breve del equipo usado
  description: string; // Descripción real tomada de Instagram
  price: number;
  currency: CurrencyCode;
  thumbnail: string; // Imagen principal (ideal recortada o limpia para la tira superior)
  images: string[]; // Galería completa de fotos reales de Instagram
  status: ProductStatus;
  featured: boolean; // Si aparece en el carrusel principal
  createdAt: string; // Fecha ISO de carga (ej: "2026-11-28") para ordenar últimos cargados
  specs: ProductSpecs;
}

/**
 * Inclusive ARS price ranges used by the catalog filter:
 * - "lte-500k":  price <= 500.000
 * - "500k-800k": 500.000 <= price <= 800.000
 * - "gte-800k":  price >= 800.000
 */
export type PriceRangeId = "lte-500k" | "500k-800k" | "gte-800k";

export interface CatalogFiltersState {
  model: string | null;
  storage: StorageOption | null;
  priceRange: PriceRangeId | null;
  search: string;
}
