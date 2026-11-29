import type {
  IphoneModel,
  Product,
  ProductImage,
  ProductSpecs,
} from "@/types/product";

/**
 * ─── Cómo reemplazar las imágenes ───────────────────────────────────────────
 * Hoy todas las fotos apuntan a un placeholder local (`PLACEHOLDER_IMAGE`).
 * Para usar fotos reales de cada equipo:
 *   1. Guardá las fotos en `public/images/products/<id-del-producto>/`
 *      (ej. `public/images/products/iphone-13-pro-256-azul-sierra/front.webp`).
 *      Formato recomendado: .webp o .jpg, proporción 3:4, ~1200x1600 px.
 *   2. En el producto, reemplazá `placeholderGallery(...)` por la lista real:
 *        images: [
 *          { src: "/images/products/<id>/front.webp", alt: "... de frente" },
 *          { src: "/images/products/<id>/back.webp",  alt: "... de espaldas" },
 *        ]
 *   3. No hace falta tocar `next.config.ts`: las rutas locales bajo `public/`
 *      funcionan directo con `next/image`. (Los .svg se sirven sin optimizar.)
 * ────────────────────────────────────────────────────────────────────────────
 */
export const PLACEHOLDER_IMAGE = "/images/products/placeholder-iphone.svg";

const GALLERY_VIEWS = ["de frente", "de espaldas", "de perfil"] as const;

function placeholderGallery(name: string): ProductImage[] {
  return GALLERY_VIEWS.map((view) => ({
    src: PLACEHOLDER_IMAGE,
    alt: `${name} ${view}`,
  }));
}

const STANDARD_INCLUDES = [
  "Equipo liberado para cualquier compañía",
  "Cable de carga",
  "Funda de regalo",
];

/** Factory specs shared by every unit of the same model. */
export const MODEL_SPECS: Record<IphoneModel, ProductSpecs> = {
  "iPhone 12 Pro": {
    display: 'Super Retina XDR OLED de 6,1" (2532 x 1170, 460 ppp)',
    refreshRate: "60 Hz",
    chip: "A14 Bionic",
    ramGb: 6,
    rearCamera:
      "Triple 12 MP: gran angular ƒ/1.6, ultra gran angular ƒ/2.4 y teleobjetivo 2x ƒ/2.0 + escáner LiDAR",
    frontCamera: "12 MP TrueDepth ƒ/2.2",
    video: "4K hasta 60 fps, HDR con Dolby Vision",
    batteryCapacityMah: 2815,
    connector: "Lightning",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.0, NFC",
    magSafe: true,
    weightGrams: 187,
    dimensions: "146,7 x 71,5 x 7,4 mm",
    releaseYear: 2020,
  },
  "iPhone 13": {
    display: 'Super Retina XDR OLED de 6,1" (2532 x 1170, 460 ppp)',
    refreshRate: "60 Hz",
    chip: "A15 Bionic (GPU de 4 núcleos)",
    ramGb: 4,
    rearCamera: "Doble 12 MP: gran angular ƒ/1.6 y ultra gran angular ƒ/2.4",
    frontCamera: "12 MP TrueDepth ƒ/2.2",
    video: "4K hasta 60 fps, HDR con Dolby Vision, Modo Cine",
    batteryCapacityMah: 3240,
    connector: "Lightning",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.0, NFC",
    magSafe: true,
    weightGrams: 173,
    dimensions: "146,7 x 71,5 x 7,65 mm",
    releaseYear: 2021,
  },
  "iPhone 13 Pro": {
    display:
      'Super Retina XDR OLED de 6,1" con ProMotion (2532 x 1170, 460 ppp)',
    refreshRate: "Hasta 120 Hz (ProMotion)",
    chip: "A15 Bionic (GPU de 5 núcleos)",
    ramGb: 6,
    rearCamera:
      "Triple 12 MP: gran angular ƒ/1.5, ultra gran angular ƒ/1.8 y teleobjetivo 3x ƒ/2.8 + escáner LiDAR",
    frontCamera: "12 MP TrueDepth ƒ/2.2",
    video: "4K hasta 60 fps, ProRes, Modo Cine, Dolby Vision",
    batteryCapacityMah: 3095,
    connector: "Lightning",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.0, NFC",
    magSafe: true,
    weightGrams: 204,
    dimensions: "146,7 x 71,5 x 7,65 mm",
    releaseYear: 2021,
  },
  "iPhone 14": {
    display: 'Super Retina XDR OLED de 6,1" (2532 x 1170, 460 ppp)',
    refreshRate: "60 Hz",
    chip: "A15 Bionic (GPU de 5 núcleos)",
    ramGb: 6,
    rearCamera: "Doble 12 MP: gran angular ƒ/1.5 y ultra gran angular ƒ/2.4",
    frontCamera: "12 MP TrueDepth ƒ/1.9 con enfoque automático",
    video: "4K hasta 60 fps, Modo Acción, Modo Cine en 4K",
    batteryCapacityMah: 3279,
    connector: "Lightning",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.3, NFC, Detección de Choques",
    magSafe: true,
    weightGrams: 172,
    dimensions: "146,7 x 71,5 x 7,8 mm",
    releaseYear: 2022,
  },
  "iPhone 14 Pro": {
    display:
      'Super Retina XDR OLED de 6,1" con ProMotion, Siempre Activa y Dynamic Island (2556 x 1179, 460 ppp)',
    refreshRate: "Hasta 120 Hz (ProMotion)",
    chip: "A16 Bionic",
    ramGb: 6,
    rearCamera:
      "48 MP principal ƒ/1.78, 12 MP ultra gran angular ƒ/2.2 y 12 MP teleobjetivo 3x ƒ/2.8 + escáner LiDAR",
    frontCamera: "12 MP TrueDepth ƒ/1.9 con enfoque automático",
    video: "4K hasta 60 fps, ProRes, Modo Acción, Modo Cine en 4K",
    batteryCapacityMah: 3200,
    connector: "Lightning",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.3, NFC, Detección de Choques",
    magSafe: true,
    weightGrams: 206,
    dimensions: "147,5 x 71,5 x 7,85 mm",
    releaseYear: 2022,
  },
  "iPhone 15": {
    display:
      'Super Retina XDR OLED de 6,1" con Dynamic Island (2556 x 1179, 460 ppp)',
    refreshRate: "60 Hz",
    chip: "A16 Bionic",
    ramGb: 6,
    rearCamera:
      "48 MP principal ƒ/1.6 (zoom 2x calidad óptica) y 12 MP ultra gran angular ƒ/2.4",
    frontCamera: "12 MP TrueDepth ƒ/1.9 con enfoque automático",
    video: "4K hasta 60 fps, Modo Acción, Modo Cine en 4K",
    batteryCapacityMah: 3349,
    connector: "USB-C",
    biometrics: "Face ID",
    waterResistance: "IP68 (hasta 6 m durante 30 min)",
    connectivity: "5G, Wi-Fi 6, Bluetooth 5.3, NFC, Detección de Choques",
    magSafe: true,
    weightGrams: 171,
    dimensions: "147,6 x 71,6 x 7,8 mm",
    releaseYear: 2023,
  },
};

type ProductInput = Omit<Product, "name" | "images" | "specs" | "includes"> &
  Partial<Pick<Product, "includes">>;

function buildProduct(input: ProductInput): Product {
  const name = `${input.model} ${input.storageGb} GB ${input.color}`;
  return {
    ...input,
    name,
    includes: input.includes ?? STANDARD_INCLUDES,
    images: placeholderGallery(name),
    specs: MODEL_SPECS[input.model],
  };
}

export const products: Product[] = [
  buildProduct({
    id: "iphone-15-128-negro",
    model: "iPhone 15",
    storageGb: 128,
    color: "Negro",
    batteryHealth: 98,
    condition: "Impecable",
    status: "disponible",
    priceUsd: 589,
    featured: true,
    description:
      "Prácticamente sin uso, siempre con funda y vidrio templado. Sin marcas ni rayones.",
    warrantyDays: 90,
  }),
  buildProduct({
    id: "iphone-14-pro-256-morado-oscuro",
    model: "iPhone 14 Pro",
    storageGb: 256,
    color: "Morado oscuro",
    batteryHealth: 93,
    condition: "Excelente",
    status: "disponible",
    priceUsd: 579,
    featured: true,
    description:
      "Pantalla perfecta. Marco de acero con un micro roce casi imperceptible en una esquina.",
    warrantyDays: 90,
  }),
  buildProduct({
    id: "iphone-14-pro-128-negro-espacial",
    model: "iPhone 14 Pro",
    storageGb: 128,
    color: "Negro espacial",
    batteryHealth: 89,
    condition: "Muy bueno",
    status: "vendido",
    priceUsd: 519,
    featured: false,
    description:
      "Detalles leves de uso en el marco. Pantalla y cámaras sin rayones.",
    warrantyDays: 60,
  }),
  buildProduct({
    id: "iphone-14-128-morado",
    model: "iPhone 14",
    storageGb: 128,
    color: "Morado",
    batteryHealth: 92,
    condition: "Impecable",
    status: "disponible",
    priceUsd: 409,
    featured: true,
    description:
      "Estado de exhibición. Usado siempre con protector de pantalla y funda.",
    warrantyDays: 90,
  }),
  buildProduct({
    id: "iphone-13-pro-512-grafito",
    model: "iPhone 13 Pro",
    storageGb: 512,
    color: "Grafito",
    batteryHealth: 88,
    condition: "Excelente",
    status: "vendido",
    priceUsd: 499,
    featured: false,
    description:
      "Mucho espacio para fotos y video ProRes. Marco y vidrio trasero en muy buen estado.",
    warrantyDays: 60,
  }),
  buildProduct({
    id: "iphone-13-pro-256-azul-sierra",
    model: "iPhone 13 Pro",
    storageGb: 256,
    color: "Azul Sierra",
    batteryHealth: 90,
    condition: "Impecable",
    status: "disponible",
    priceUsd: 449,
    featured: true,
    description:
      "Sin marcas visibles. Pantalla ProMotion de 120 Hz en perfecto estado.",
    warrantyDays: 90,
  }),
  buildProduct({
    id: "iphone-13-256-azul",
    model: "iPhone 13",
    storageGb: 256,
    color: "Azul",
    batteryHealth: 86,
    condition: "Muy bueno",
    status: "vendido",
    priceUsd: 359,
    featured: false,
    description:
      "Algunos micro rayones en el marco de aluminio. Pantalla impecable.",
    warrantyDays: 60,
  }),
  buildProduct({
    id: "iphone-13-128-medianoche",
    model: "iPhone 13",
    storageGb: 128,
    color: "Medianoche",
    batteryHealth: 89,
    condition: "Excelente",
    status: "disponible",
    priceUsd: 329,
    featured: true,
    description:
      "Muy bien cuidado. Un detalle mínimo en el borde inferior, visible solo de cerca.",
    warrantyDays: 90,
  }),
  buildProduct({
    id: "iphone-12-pro-256-grafito",
    model: "iPhone 12 Pro",
    storageGb: 256,
    color: "Grafito",
    batteryHealth: 87,
    condition: "Excelente",
    status: "disponible",
    priceUsd: 339,
    featured: false,
    description:
      "Triple cámara con LiDAR funcionando al 100 %. Pantalla y vidrio trasero sin rayones.",
    warrantyDays: 60,
  }),
  buildProduct({
    id: "iphone-12-pro-128-azul-pacifico",
    model: "iPhone 12 Pro",
    storageGb: 128,
    color: "Azul Pacífico",
    batteryHealth: 84,
    condition: "Muy bueno",
    status: "vendido",
    priceUsd: 299,
    featured: false,
    description:
      "Marcas leves de uso en el marco de acero. Funciona perfecto, ideal como primer iPhone Pro.",
    warrantyDays: 60,
  }),
];
