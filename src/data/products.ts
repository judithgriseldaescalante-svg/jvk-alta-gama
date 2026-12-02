import type { Product, ProductSpecs } from "@/types/product";

/**
 * ─── Imágenes: placeholders hoy, fotos reales después ───────────────────────
 * La UI de Dev 2 usa dos tipos de imagen:
 *   - `thumbnail` → recorte PNG sin fondo (tira de últimos ingresos).
 *     Carpeta: `public/images/iPhoneSinFondo-fotos/`
 *   - `images`    → banners verticales .webp (tarjetas, carrusel y modal).
 *     Carpeta: `public/images/iPhoneBanners/`
 *
 * Los equipos sin `photos` usan el SVG de su modelo en `public/images/products/`,
 * así `next/image` nunca da 404. Si `banners` está vacío, la galería usa el recorte.
 *
 * Para pasar a las fotos reales de un equipo, agregale `photos` en la lista
 * de abajo con los nombres EXACTOS de los archivos (espacios, acentos y símbolos se
 * codifican automáticamente):
 *
 *   photos: {
 *     thumbnail: "iPhone 13 Pro azul.png",
 *     banners: ["iPhone 13 Pro azul (1).webp", "iPhone 13 Pro azul (2).webp"],
 *   },
 *
 * Recomendado: nombres en minúsculas y con guiones, igual que el `slug`
 * (ej. `iphone-13-pro-256-azul-sierra.png`), para evitar problemas de
 * mayúsculas al desplegar en Linux/Vercel.
 * ────────────────────────────────────────────────────────────────────────────
 */
export const THUMBNAILS_DIR = "/images/iPhoneSinFondo-fotos";
export const BANNERS_DIR = "/images/iPhoneBanners";

/** Public URL of a file in `public/<dir>/`, with spaces and accents encoded. */
export const publicImage = (dir: string, fileName: string) =>
  `${dir}/${encodeURIComponent(fileName)}`;

const imagePath = (file: string) => `/images/products/${file}.svg`;

const PLACEHOLDERS = {
  "iPhone 12 Pro": imagePath("iphone-12-pro"),
  "iPhone 13": imagePath("iphone-13"),
  "iPhone 13 Pro": imagePath("iphone-13-pro"),
  "iPhone 14": imagePath("iphone-14"),
  "iPhone 14 Pro": imagePath("iphone-14-pro"),
  "iPhone 15": imagePath("iphone-15"),
} as const;

type CatalogModel = keyof typeof PLACEHOLDERS;

const STANDARD_INCLUDES = [
  "Equipo liberado",
  "Cable de carga",
  "Funda de regalo",
];

const LIGHTNING = "Lightning";
const DUAL_SIM = "Nano SIM + eSIM";

/** Factory specs shared by every unit of the same model. */
export const MODEL_SPECS: Record<CatalogModel, ProductSpecs> = {
  "iPhone 12 Pro": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A14 Bionic",
    camera:
      "Triple 12 MP (gran angular, ultra gran angular y teleobjetivo 2x) + LiDAR",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
    includes: STANDARD_INCLUDES,
  },
  "iPhone 13": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A15 Bionic",
    camera: "Doble 12 MP (gran angular y ultra gran angular), Modo Cine",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
    includes: STANDARD_INCLUDES,
  },
  "iPhone 13 Pro": {
    screen: 'Super Retina XDR OLED de 6,1" con ProMotion 120 Hz',
    chip: "A15 Bionic (GPU de 5 núcleos)",
    camera:
      "Triple 12 MP (gran angular, ultra gran angular y teleobjetivo 3x) + LiDAR, ProRes",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
    includes: STANDARD_INCLUDES,
  },
  "iPhone 14": {
    screen: 'Super Retina XDR OLED de 6,1" (2532 x 1170)',
    chip: "A15 Bionic (GPU de 5 núcleos)",
    camera: "Doble 12 MP (gran angular y ultra gran angular), Modo Acción",
    faceId: true,
    sim: DUAL_SIM,
    connector: LIGHTNING,
    includes: STANDARD_INCLUDES,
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
    includes: STANDARD_INCLUDES,
  },
  "iPhone 15": {
    screen: 'Super Retina XDR OLED de 6,1" con Dynamic Island',
    chip: "A16 Bionic",
    camera: "48 MP principal (zoom 2x) + 12 MP ultra gran angular",
    faceId: true,
    sim: DUAL_SIM,
    connector: "USB-C",
    includes: STANDARD_INCLUDES,
  },
};

/** Real photo file names (only the name, not the folder). */
interface ProductPhotos {
  thumbnail: string; // PNG in public/images/iPhoneSinFondo-fotos/
  banners: string[]; // .webp in public/images/iPhoneBanners/
}

type ProductInput = Omit<
  Product,
  "id" | "model" | "currency" | "thumbnail" | "images" | "specs"
> & { model: CatalogModel; photos?: ProductPhotos };

function buildProduct({ photos, ...input }: ProductInput): Product {
  const placeholder = PLACEHOLDERS[input.model];
  return {
    ...input,
    id: input.slug,
    currency: "ARS",
    thumbnail: photos
      ? publicImage(THUMBNAILS_DIR, photos.thumbnail)
      : placeholder,
    images: photos
      ? photos.banners.length > 0
        ? photos.banners.map((file) => publicImage(BANNERS_DIR, file))
        : [publicImage(THUMBNAILS_DIR, photos.thumbnail)]
      : [placeholder, placeholder, placeholder],
    specs: MODEL_SPECS[input.model],
  };
}

/** Prices are reference values in ARS, to be adjusted by the store. */
export const products: Product[] = [
  buildProduct({
    slug: "iphone-15-128-negro",
    photos: { thumbnail: "iphone-15-128-negro.png", banners: ["iphone-15-128-negro-1.webp"] },
    model: "iPhone 15",
    storage: "128 GB",
    color: "Negro",
    batteryHealth: 97,
    condition: "Impecable",
    conditionNotes: "Sin marcas ni rayones, siempre usado con funda y vidrio.",
    description:
      "iPhone 15 con USB-C y Dynamic Island, prácticamente sin uso. Ideal para quien busca lo más reciente a mejor precio.",
    price: 1050000,
    status: "disponible",
    featured: true,
    createdAt: "2026-11-28",
  }),
  buildProduct({
    slug: "iphone-14-pro-256-morado-oscuro",
    photos: { thumbnail: "iphone-14-pro-256-morado-oscuro.png", banners: ["iphone-14-pro-256-morado-oscuro-1.webp", "iphone-14-pro-256-morado-oscuro-2.webp"] },
    model: "iPhone 14 Pro",
    storage: "256 GB",
    color: "Morado oscuro",
    batteryHealth: 93,
    condition: "Excelente",
    conditionNotes:
      "Pantalla perfecta. Micro roce casi imperceptible en una esquina del marco.",
    description:
      "Cámara de 48 MP, pantalla Siempre Activa y 256 GB para fotos y video sin preocuparte por el espacio.",
    price: 1100000,
    status: "disponible",
    featured: true,
    createdAt: "2026-11-27",
  }),
  buildProduct({
    slug: "iphone-14-pro-128-negro-espacial",
    photos: { thumbnail: "iphone-14-pro-128-negro-espacial.png", banners: [] },
    model: "iPhone 14 Pro",
    storage: "128 GB",
    color: "Negro espacial",
    batteryHealth: 89,
    condition: "Muy bueno",
    conditionNotes:
      "Detalles leves de uso en el marco. Pantalla y cámaras sin rayones.",
    description:
      "Gama Pro con Dynamic Island y triple cámara. Excelente rendimiento con el chip A16.",
    price: 980000,
    status: "agotado",
    featured: true,
    createdAt: "2026-11-20",
  }),
  buildProduct({
    slug: "iphone-14-128-morado",
    model: "iPhone 14",
    storage: "128 GB",
    color: "Morado",
    batteryHealth: 92,
    condition: "Impecable",
    conditionNotes: "Estado de exhibición, sin marcas visibles.",
    description:
      "iPhone 14 con Modo Acción y Detección de Choques. Muy cuidado, batería en gran estado.",
    price: 820000,
    status: "disponible",
    featured: true,
    createdAt: "2026-11-25",
  }),
  buildProduct({
    slug: "iphone-13-pro-512-grafito",
    model: "iPhone 13 Pro",
    storage: "512 GB",
    color: "Grafito",
    batteryHealth: 88,
    condition: "Excelente",
    conditionNotes: "Marco y vidrio trasero en muy buen estado.",
    description:
      "512 GB para grabar en ProRes. Pantalla ProMotion de 120 Hz súper fluida.",
    price: 900000,
    status: "agotado",
    featured: false,
    createdAt: "2026-11-15",
  }),
  buildProduct({
    slug: "iphone-13-pro-256-azul-sierra",
    model: "iPhone 13 Pro",
    storage: "256 GB",
    color: "Azul Sierra",
    batteryHealth: 90,
    condition: "Impecable",
    conditionNotes:
      "Sin marcas visibles, pantalla ProMotion en perfecto estado.",
    description:
      "Triple cámara con teleobjetivo 3x y LiDAR. Un Pro muy completo en un estado impecable.",
    price: 850000,
    status: "disponible",
    featured: true,
    createdAt: "2026-11-24",
  }),
  buildProduct({
    slug: "iphone-13-256-azul",
    model: "iPhone 13",
    storage: "256 GB",
    color: "Azul",
    batteryHealth: 87,
    condition: "Excelente",
    conditionNotes:
      "Un detalle mínimo en el borde inferior, visible solo de cerca.",
    description:
      "Doble cámara con Modo Cine y 256 GB. Gran autonomía y rendimiento con el A15.",
    price: 720000,
    status: "disponible",
    featured: false,
    createdAt: "2026-11-22",
  }),
  buildProduct({
    slug: "iphone-13-128-medianoche",
    photos: { thumbnail: "iphone-13-128-medianoche.png", banners: ["iphone-13-128-medianoche-1.webp"] },
    model: "iPhone 13",
    storage: "128 GB",
    color: "Medianoche",
    batteryHealth: 86,
    condition: "Muy bueno",
    conditionNotes: "Algunos micro rayones en el marco de aluminio.",
    description:
      "iPhone 13 confiable para el día a día, con pantalla OLED y Face ID.",
    price: 650000,
    status: "agotado",
    featured: false,
    createdAt: "2026-11-12",
  }),
  buildProduct({
    slug: "iphone-12-pro-256-azul-pacifico",
    photos: { thumbnail: "iphone-12-pro-256-azul-pacifico.png", banners: ["iphone-12-pro-256-azul-pacifico-1.webp", "iphone-12-pro-256-azul-pacifico-2.webp"] },
    model: "iPhone 12 Pro",
    storage: "256 GB",
    color: "Azul Pacífico",
    batteryHealth: 84,
    condition: "Excelente",
    conditionNotes: "Pantalla y vidrio trasero sin rayones.",
    description:
      "Triple cámara con LiDAR funcionando al 100 %. Acero inoxidable y MagSafe.",
    price: 600000,
    status: "agotado",
    featured: false,
    createdAt: "2026-11-08",
  }),
  buildProduct({
    slug: "iphone-12-pro-128-grafito",
    photos: { thumbnail: "iphone-12-pro-128-grafito.png", banners: [] },
    model: "iPhone 12 Pro",
    storage: "128 GB",
    color: "Grafito",
    batteryHealth: 85,
    condition: "Muy bueno",
    conditionNotes: "Marcas leves de uso en el marco de acero.",
    description:
      "La puerta de entrada a la gama Pro: triple cámara y 5G a un precio accesible.",
    price: 480000,
    status: "disponible",
    featured: false,
    createdAt: "2026-11-18",
  }),
];
