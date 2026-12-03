import type { Product, ProductSpecs } from "@/types/product";

/**
 * Catálogo fijo SOLO para tests de filtros: así los tests no se rompen cada
 * vez que se actualiza el catálogo real de `src/data/products.ts`.
 */
const SPECS: ProductSpecs = {
  screen: 'Super Retina XDR OLED de 6,1"',
  chip: "A15 Bionic",
  camera: "Doble 12 MP",
  faceId: true,
  sim: "Nano SIM + eSIM",
  connector: "Lightning",
  includes: ["Cable de carga"],
};

type SampleInput = Pick<
  Product,
  | "model"
  | "storage"
  | "color"
  | "condition"
  | "price"
  | "status"
  | "featured"
  | "createdAt"
  | "batteryHealth"
>;

function sample(input: SampleInput): Product {
  const slug = `${input.model}-${input.storage}-${input.color}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  return {
    ...input,
    id: slug,
    slug,
    conditionNotes: "",
    description: "",
    currency: "ARS",
    thumbnail: `/images/test/${slug}.png`,
    images: [`/images/test/${slug}.webp`],
    specs: SPECS,
  };
}

export const sampleProducts: Product[] = [
  sample({ model: "iPhone 15", storage: "128 GB", color: "Negro", condition: "Impecable", price: 1050000, status: "disponible", featured: true, createdAt: "2026-11-28", batteryHealth: 97 }),
  sample({ model: "iPhone 14 Pro", storage: "256 GB", color: "Morado oscuro", condition: "Excelente", price: 1100000, status: "disponible", featured: true, createdAt: "2026-11-27", batteryHealth: 93 }),
  sample({ model: "iPhone 14 Pro", storage: "128 GB", color: "Negro espacial", condition: "Muy bueno", price: 980000, status: "agotado", featured: true, createdAt: "2026-11-20", batteryHealth: 89 }),
  sample({ model: "iPhone 14", storage: "128 GB", color: "Morado", condition: "Impecable", price: 820000, status: "disponible", featured: true, createdAt: "2026-11-25", batteryHealth: 92 }),
  sample({ model: "iPhone 13 Pro", storage: "512 GB", color: "Grafito", condition: "Excelente", price: 900000, status: "agotado", featured: false, createdAt: "2026-11-15", batteryHealth: 88 }),
  sample({ model: "iPhone 13 Pro", storage: "256 GB", color: "Azul Sierra", condition: "Impecable", price: 850000, status: "disponible", featured: true, createdAt: "2026-11-24", batteryHealth: 90 }),
  sample({ model: "iPhone 13", storage: "256 GB", color: "Azul", condition: "Excelente", price: 720000, status: "disponible", featured: false, createdAt: "2026-11-22", batteryHealth: 87 }),
  sample({ model: "iPhone 13", storage: "128 GB", color: "Medianoche", condition: "Muy bueno", price: 650000, status: "agotado", featured: false, createdAt: "2026-11-12", batteryHealth: 86 }),
  sample({ model: "iPhone 12 Pro", storage: "256 GB", color: "Azul Pacífico", condition: "Excelente", price: 600000, status: "agotado", featured: false, createdAt: "2026-11-08", batteryHealth: 84 }),
  sample({ model: "iPhone 12 Pro", storage: "128 GB", color: "Grafito", condition: "Muy bueno", price: 480000, status: "disponible", featured: false, createdAt: "2026-11-18", batteryHealth: 85 }),
];
