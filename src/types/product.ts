/**
 * Domain contract for the JVK Alta Gama catalog.
 * Every device is USED: there is intentionally no "new" condition.
 */

/** Availability shown in the card badge ("Disponible" / "Agotado" in the UI). */
export type ProductStatus = "disponible" | "vendido";

/** Cosmetic grade of a used device, from best to worst. */
export type CosmeticCondition = "Impecable" | "Excelente" | "Muy bueno";

export type StorageCapacityGb = 64 | 128 | 256 | 512 | 1024;

export type IphoneModel =
  | "iPhone 12 Pro"
  | "iPhone 13"
  | "iPhone 13 Pro"
  | "iPhone 14"
  | "iPhone 14 Pro"
  | "iPhone 15";

export interface ProductImage {
  /** Path under `public/` (e.g. `/images/products/<id>/front.webp`). */
  src: string;
  /** Spanish alt text for accessibility. */
  alt: string;
}

export interface ProductSpecs {
  display: string;
  refreshRate: string;
  chip: string;
  ramGb: number;
  rearCamera: string;
  frontCamera: string;
  video: string;
  batteryCapacityMah: number;
  connector: "Lightning" | "USB-C";
  biometrics: "Face ID";
  waterResistance: string;
  connectivity: string;
  magSafe: boolean;
  weightGrams: number;
  dimensions: string;
  releaseYear: number;
}

export interface Product {
  /** Unique, URL-safe identifier. */
  id: string;
  model: IphoneModel;
  /** Display name, e.g. "iPhone 13 Pro 256 GB Azul Sierra". */
  name: string;
  storageGb: StorageCapacityGb;
  color: string;
  /** Real battery health percentage (0-100). */
  batteryHealth: number;
  condition: CosmeticCondition;
  status: ProductStatus;
  priceUsd: number;
  /** Shown in the home carousel. */
  featured: boolean;
  /** Short cosmetic/usage description in Spanish. */
  description: string;
  /** What is delivered with the device, in Spanish. */
  includes: string[];
  warrantyDays: number;
  images: ProductImage[];
  specs: ProductSpecs;
}
