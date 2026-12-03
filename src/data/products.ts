import type { Product, ProductSpecs } from "@/types/product";

/**
 * ─── Catálogo real de JVK Alta Gama ─────────────────────────────────────────
 * Datos tomados de `Listado_de_iPhones.txt`.
 *
 * Imágenes que usa la UI de Dev 2:
 *   - `thumbnail` → recorte PNG sin fondo (tira de últimos ingresos).
 *     Carpeta: `public/images/iPhoneSinFondo-fotos/`
 *   - `images`    → banners verticales .webp (tarjetas, carrusel y modal).
 *     Carpeta: `public/images/iPhoneBanners/`
 *
 * El carrusel muestra los 5 últimos ingresos (por `createdAt`), estén
 * disponibles o agotados: ver `getFeaturedProducts` en `src/lib/filters.ts`.
 *
 * Para cargar un equipo nuevo, agregá un `buildProduct({...})` al principio
 * de la lista con el siguiente `number` y los nombres EXACTOS de sus fotos
 * (los espacios y acentos se codifican solos). El `slug` y el `id` se generan
 * a partir de modelo, almacenamiento y color.
 * ────────────────────────────────────────────────────────────────────────────
 */
export const THUMBNAILS_DIR = "/images/iPhoneSinFondo-fotos";
export const BANNERS_DIR = "/images/iPhoneBanners";

/** URL pública de un archivo en `public/<dir>/`, con espacios y acentos codificados. */
export const publicImage = (dir: string, fileName: string) =>
  `${dir}/${encodeURIComponent(fileName)}`;

/** "iPhone 12 Pro", "128 GB", "Azul Pacífico" → "iphone-12-pro-128-azul-pacifico". */
export function slugify(...parts: string[]): string {
  return parts
    .join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\bgb\b/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const LIGHTNING = "Lightning";
const USB_C = "USB-C";
const DUAL_SIM = "Nano SIM + eSIM";

type ModelSpecs = Omit<ProductSpecs, "includes">;

/** Specs de fábrica compartidas por todas las unidades del mismo modelo. */
export const MODEL_SPECS = {
  "iPhone 12": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A14 Bionic",
    camera: "Doble 12 MP (gran angular y ultra gran angular)",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 12 Pro": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A14 Bionic",
    camera:
      "Triple 12 MP (gran angular, ultra gran angular y teleobjetivo 2x) + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 12 Pro Max": {
    screen: 'Super Retina XDR OLED de 6,7" (2778 x 1284)',
    chip: "A14 Bionic",
    camera:
      "Triple 12 MP (gran angular, ultra gran angular y teleobjetivo 2,5x) + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 13": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A15 Bionic",
    camera: "Doble 12 MP (gran angular y ultra gran angular), Modo Cine",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 13 Pro Max": {
    screen: 'Super Retina XDR OLED de 6,7" con ProMotion 120 Hz',
    chip: "A15 Bionic (GPU de 5 núcleos)",
    camera:
      "Triple 12 MP (gran angular, ultra gran angular y teleobjetivo 3x) + LiDAR, ProRes",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 14": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A15 Bionic (GPU de 5 núcleos)",
    camera: "Doble 12 MP (gran angular y ultra gran angular), Modo Acción",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 14 Pro": {
    screen:
      'Super Retina XDR OLED de 6,1" con ProMotion 120 Hz, Siempre Activa y Dynamic Island',
    chip: "A16 Bionic",
    camera:
      "48 MP principal + 12 MP ultra gran angular + 12 MP teleobjetivo 3x + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 14 Pro Max": {
    screen:
      'Super Retina XDR OLED de 6,7" con ProMotion 120 Hz, Siempre Activa y Dynamic Island',
    chip: "A16 Bionic",
    camera:
      "48 MP principal + 12 MP ultra gran angular + 12 MP teleobjetivo 3x + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
  },
  "iPhone 15": {
    screen: 'Super Retina XDR OLED de 6,1" con Dynamic Island',
    chip: "A16 Bionic",
    camera: "48 MP principal (zoom 2x) + 12 MP ultra gran angular",
    faceId: true,
    sim: DUAL_SIM,
    connector: USB_C,
  },
  "iPhone 15 Plus": {
    screen: 'Super Retina XDR OLED de 6,7" con Dynamic Island',
    chip: "A16 Bionic",
    camera: "48 MP principal (zoom 2x) + 12 MP ultra gran angular",
    faceId: true,
    sim: DUAL_SIM,
    connector: USB_C,
  },
  "iPhone 15 Pro": {
    screen:
      'Super Retina XDR OLED de 6,1" con ProMotion 120 Hz, Siempre Activa y Dynamic Island',
    chip: "A17 Pro",
    camera:
      "48 MP principal + 12 MP ultra gran angular + 12 MP teleobjetivo 3x + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: "USB-C (USB 3)",
  },
} satisfies Record<string, ModelSpecs>;

export type CatalogModel = keyof typeof MODEL_SPECS;

/** Nombres de archivo de las fotos reales (solo el nombre, sin la carpeta). */
interface ProductPhotos {
  thumbnail: string; // PNG sin fondo en public/images/iPhoneSinFondo-fotos/
  banners: string[]; // .webp en public/images/iPhoneBanners/
}

type ProductInput = Omit<
  Product,
  "id" | "slug" | "model" | "currency" | "thumbnail" | "images" | "specs" | "createdAt"
> & {
  /** Número del equipo en el listado: más alto = cargado más recientemente. */
  number: number;
  model: CatalogModel;
  includes: string[];
  photos: ProductPhotos;
};

/**
 * Fecha de carga usada solo para ordenar "últimos ingresos": el listado no trae
 * fechas reales, así que el número del equipo define el orden (#25 → 2026-11-25).
 */
const createdAtFor = (number: number) =>
  `2026-11-${String(number).padStart(2, "0")}`;

function buildProduct({
  number,
  includes,
  photos,
  ...input
}: ProductInput): Product {
  const slug = slugify(input.model, input.storage, input.color);
  const images = photos.banners.map((file) => publicImage(BANNERS_DIR, file));
  return {
    ...input,
    id: slug,
    slug,
    currency: "ARS",
    thumbnail: publicImage(THUMBNAILS_DIR, photos.thumbnail),
    images,
    createdAt: createdAtFor(number),
    specs: { ...MODEL_SPECS[input.model], includes },
  };
}

const NO_DETAILS = "Sin detalles estéticos.";

/** Precios en ARS. Ordenados del ingreso más reciente al más antiguo. */
export const products: Product[] = [
  buildProduct({
    number: 25,
    model: "iPhone 15 Pro",
    storage: "128 GB",
    color: "Grafito",
    batteryHealth: 83,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con caja original.",
    includes: ["Caja original"],
    price: 900000,
    status: "disponible",
    featured: true,
    photos: { thumbnail: "iPhone 15 Pro.png", banners: ["25.webp"] },
  }),
  buildProduct({
    number: 24,
    model: "iPhone 14 Pro Max",
    storage: "256 GB",
    color: "Grafito",
    batteryHealth: 82,
    condition: "Muy bueno",
    conditionNotes:
      "Marcas en la tapa trasera provocadas por el uso de la funda.",
    description: "Con caja original y cable de carga.",
    includes: ["Caja original", "Cable de carga"],
    price: 800000,
    status: "agotado",
    featured: true,
    photos: { thumbnail: "iphone-14-pro-128-negro-espacial.png", banners: ["24.webp"] },
  }),
  buildProduct({
    number: 23,
    model: "iPhone 14 Pro",
    storage: "256 GB",
    color: "Plata",
    batteryHealth: 80,
    condition: "Excelente",
    conditionNotes:
      "Un pequeño rayón cerca del notch, solo se ve a contraluz.",
    description: "Con caja original.",
    includes: ["Caja original"],
    price: 750000,
    status: "agotado",
    featured: true,
    photos: { thumbnail: "iphone-14-pro-256-morado-oscuro.png", banners: ["23.webp"] },
  }),
  buildProduct({
    number: 22,
    model: "iPhone 12 Pro",
    storage: "256 GB",
    color: "Azul Pacífico",
    batteryHealth: 78,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye cargador, funda y vidrio templado.",
    includes: ["Cargador", "Funda", "Vidrio templado"],
    price: 400000,
    status: "agotado",
    featured: true,
    photos: { thumbnail: "iphone-12pro-azulpacifico-256.png", banners: ["22.webp"] },
  }),
  buildProduct({
    number: 21,
    model: "iPhone 12 Pro Max",
    storage: "128 GB",
    color: "Azul Pacífico",
    batteryHealth: 85,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con caja original.",
    includes: ["Caja original"],
    price: 500000,
    status: "agotado",
    featured: true,
    photos: { thumbnail: "iphone-12ProMax-azulpacifico-128.png", banners: ["21.webp"] },
  }),
  buildProduct({
    number: 20,
    model: "iPhone 13",
    storage: "128 GB",
    color: "Azul Medianoche",
    batteryHealth: 87,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con caja original y cable de carga.",
    includes: ["Caja original", "Cable de carga"],
    price: 530000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-13-128-medianoche.png", banners: ["20.webp"] },
  }),
  buildProduct({
    number: 19,
    model: "iPhone 12 Pro Max",
    storage: "512 GB",
    color: "Grafito",
    batteryHealth: 83,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Se entrega con funda y cable de carga.",
    includes: ["Funda", "Cable de carga"],
    price: 530000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12ProMax-512-grafito.png", banners: ["19.webp"] },
  }),
  buildProduct({
    number: 18,
    model: "iPhone 15",
    storage: "128 GB",
    color: "Negro",
    batteryHealth: 88,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye caja original, cable de carga y fundas.",
    includes: ["Caja original", "Cable de carga", "Fundas"],
    price: 730000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-15-128-negro.png", banners: ["18.webp"] },
  }),
  buildProduct({
    number: 17,
    model: "iPhone 15 Plus",
    storage: "128 GB",
    color: "Rosa",
    batteryHealth: 83,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con caja original y cable de carga.",
    includes: ["Caja original", "Cable de carga"],
    price: 800000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-15Plus-rosa.png", banners: ["17.webp"] },
  }),
  buildProduct({
    number: 16,
    model: "iPhone 15",
    storage: "128 GB",
    color: "Rosa",
    batteryHealth: 85,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con fundas, caja original y cable de carga.",
    includes: ["Fundas", "Caja original", "Cable de carga"],
    price: 700000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-15-rosa.png", banners: ["16.webp"] },
  }),
  buildProduct({
    number: 15,
    model: "iPhone 14",
    storage: "128 GB",
    color: "Blanco",
    batteryHealth: 78,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con caja original.",
    includes: ["Caja original"],
    price: 500000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-14-blanco.png", banners: ["15.webp"] },
  }),
  buildProduct({
    number: 14,
    model: "iPhone 15",
    storage: "128 GB",
    color: "Verde",
    batteryHealth: 85,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con cargador y funda.",
    includes: ["Cargador", "Funda"],
    price: 720000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-15-verde.png", banners: ["14.webp"] },
  }),
  buildProduct({
    number: 13,
    model: "iPhone 14 Pro",
    storage: "128 GB",
    color: "Plata",
    batteryHealth: 84,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con su caja original.",
    includes: ["Caja original"],
    price: 720000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-14PRO-128.png", banners: ["13.webp"] },
  }),
  buildProduct({
    number: 12,
    model: "iPhone 12 Pro",
    storage: "128 GB",
    color: "Grafito",
    batteryHealth: 82,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "",
    includes: [],
    price: 440000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12pro-grafito-128.png", banners: ["12.webp"] },
  }),
  buildProduct({
    number: 11,
    model: "iPhone 12 Pro",
    storage: "128 GB",
    color: "Oro",
    batteryHealth: 86,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "",
    includes: [],
    price: 480000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12pro-oro-128.png", banners: ["11.webp"] },
  }),
  buildProduct({
    number: 10,
    model: "iPhone 15",
    storage: "128 GB",
    color: "Celeste",
    batteryHealth: 83,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Con funda.",
    includes: ["Funda"],
    price: 700000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-15-celeste.png", banners: ["10.webp"] },
  }),
  buildProduct({
    number: 9,
    model: "iPhone 12 Pro",
    storage: "256 GB",
    color: "Oro",
    batteryHealth: 79,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye caja original.",
    includes: ["Caja original"],
    price: 450000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12pro-256.png", banners: ["9.webp"] },
  }),
  buildProduct({
    number: 8,
    model: "iPhone 13 Pro Max",
    storage: "128 GB",
    color: "Grafito",
    batteryHealth: 83,
    condition: "Excelente",
    conditionNotes:
      "Una mini marquita en el borde de una de las cámaras, casi imperceptible.",
    description: "Incluye cable original y protector de cámaras.",
    includes: ["Cable original", "Protector de cámaras"],
    price: 650000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-13-pro-max.png", banners: ["8.webp"] },
  }),
  buildProduct({
    number: 7,
    model: "iPhone 12 Pro Max",
    storage: "128 GB",
    color: "Grafito",
    batteryHealth: 78,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye funda de regalo.",
    includes: ["Funda de regalo"],
    price: 500000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12-pro-max-grafito.png", banners: ["7.webp"] },
  }),
  buildProduct({
    number: 6,
    model: "iPhone 13",
    storage: "128 GB",
    color: "Rosa",
    batteryHealth: 88,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye caja, vidrio templado y cable original.",
    includes: ["Caja", "Vidrio templado", "Cable original"],
    price: 600000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-13-rosa.png", banners: ["6.webp"] },
  }),
  buildProduct({
    number: 5,
    model: "iPhone 12 Pro",
    storage: "128 GB",
    color: "Azul Pacífico",
    batteryHealth: 76,
    condition: "Excelente",
    conditionNotes: "Rayitas casi imperceptibles en la pantalla.",
    description: "Incluye funda y cable.",
    includes: ["Funda", "Cable"],
    price: 400000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12-pro-128-azul-pacifico.png", banners: ["5.webp"] },
  }),
  buildProduct({
    number: 3,
    model: "iPhone 13",
    storage: "128 GB",
    color: "Verde",
    batteryHealth: 80,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye caja, vidrio templado, funda y cable original.",
    includes: ["Caja", "Vidrio templado", "Funda", "Cable original"],
    price: 515000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-13-verde.png", banners: ["3.webp"] },
  }),
  buildProduct({
    number: 2,
    model: "iPhone 12",
    storage: "64 GB",
    color: "Verde agua",
    batteryHealth: 75,
    condition: "Excelente",
    conditionNotes: "Leves marquitas en la pantalla.",
    description: "Incluye funda y vidrio templado.",
    includes: ["Funda", "Vidrio templado"],
    price: 300000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12.png", banners: ["2.webp"] },
  }),
  buildProduct({
    number: 1,
    model: "iPhone 12 Pro",
    storage: "256 GB",
    color: "Grafito",
    batteryHealth: 77,
    condition: "Impecable",
    conditionNotes: NO_DETAILS,
    description: "Incluye caja, funda, vidrio templado y cable original.",
    includes: ["Caja", "Funda", "Vidrio templado", "Cable original"],
    price: 500000,
    status: "agotado",
    featured: false,
    photos: { thumbnail: "iphone-12pro-grafito-256.png", banners: ["1.webp"] },
  }),
];
