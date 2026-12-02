# JVK Alta Gama — Guía de Ingeniería y Reglas del Proyecto

## Objetivo del producto
Sitio web responsive de divulgación e información de celulares **iPhone usados seleccionados** para **JVK Alta Gama**. Los usuarios exploran modelos, revisan especificaciones completas, estado estético, condición de batería y precio, y se redirigen por botón a WhatsApp (con mensaje prellenado) para concretar la compra en privado.

## Stack Tecnológico
- **Framework:** Next.js (App Router) + React + TypeScript (modo estricto)
- **Estilos y UI:** Tailwind CSS + shadcn/ui (Radix UI) + Lucide React
- **Animaciones:** Framer Motion
- **Testing:** Vitest + React Testing Library + jsdom
- **Calidad:** ESLint + Prettier (`prettier-plugin-tailwindcss`)

> Respetar también las directivas de versión de Next.js presentes en `AGENTS.md`.

## Paleta de Colores Oficial (Azul marino + Gris claro)
Mantener estrictamente esta paleta en toda la interfaz (estilo minimalista inspirado en Apple):
- **Fondo principal de la página (Gris claro):** `#F5F5F7` (`bg-[#F5F5F7]`)
- **Superficies y tarjetas:** Blanco puro `#FFFFFF` (`bg-white`) con bordes sutiles `#E2E8F0` (`border-slate-200`)
- **Color primario de marca (Azul marino):** `#0F2342` (botones principales, estados activos de filtros, encabezados fuertes, acentos de marca)
- **Azul marino hover / interactivo:** `#1A365D`
- **Azul marino suave (fondos de badges / pills activas):** `#EBF0F7` con texto `#0F2342`
- **Texto principal:** `#0F172A` (slate muy oscuro / casi negro azulado)
- **Texto secundario / metadatos:** `#475569` (`text-slate-600`)
- **Acento exclusivo WhatsApp:** `#16A34A` / `#25D366` (usar únicamente en botones/íconos de WhatsApp para máxima claridad de conversión)

## Reglas de Negocio Innegociables
1. **100% Equipos Usados:** Todos los dispositivos del catálogo son usados. Nunca mostrar etiquetas de "Nuevo" referidas a la condición del equipo. El badge superior indica condición estética/técnica (`Agotado`, `Disponible`) junto con el porcentaje real de salud de batería y almacenamiento interno.
2. **Tira superior de últimos cargados (`LatestArrivalsStrip`):** Ubicada debajo del Header. Muestra en formato horizontal compacto los **últimos celulares cargados** (ordenados por `createdAt` descendente), inspirada en la barra de productos de Apple: miniatura limpia arriba, nombre del modelo abajo y opcionalmente una micro-etiqueta `"Ingreso"` en azul marino para los más recientes. Al hacer clic en un equipo, abre su modal de "Más info".
   - Como las fotos reales provienen de Instagram, las miniaturas deben verse prolijas ya sea con PNG sin fondo (`object-contain`) o dentro de un contenedor cuadrado redondeado limpio (`rounded-xl bg-white border border-slate-200/80 overflow-hidden`).
3. **Modal "Más info":** Al hacer clic en "Más info" en cualquier tarjeta (o en la tira superior), se abre una ventana emergente (`Dialog` de shadcn/ui) con la ficha completa del equipo, descripción real de Instagram, galería de fotos y CTA principal a WhatsApp. El fondo debe opacarse con desenfoque (`bg-[#0F2342]/60 backdrop-blur-sm`).
4. **Navegación Mobile (Píldora flotante estilo Apple):** En pantallas móviles (`md:hidden`), la navegación inferior es una barra flotante con forma de píldora (`rounded-full`), separada del borde inferior (`bottom-4`), con efecto cristal translúcido (`bg-white/75 backdrop-blur-xl border border-[#0F2342]/10 shadow-lg`). Íconos y estado activo en Azul marino (`#0F2342`). Incluye 3 acciones: **Home**, **Catálogo** (scroll suave a `#catalogo`) y **Buscador**.
5. **Footer con margen inferior seguro:** Fondo en Azul marino (`#0F2342`) con texto claro o Gris claro estructurado; debe incluir bloques de confianza para compra de usados (verificación, garantía, aviso legal de marca independiente no afiliada a Apple) y una firma discreta de los desarrolladores al pie. En móvil incluir `pb-28 md:pb-10` para que la píldora flotante nunca tape el contenido.
6. **Seguridad en enlaces externos:** Todo enlace a WhatsApp, Instagram o portafolios abierto en nueva pestaña debe llevar `target="_blank" rel="noopener noreferrer"`.
7. **Variables de entorno:** Número de WhatsApp (`NEXT_PUBLIC_WHATSAPP_NUMBER`) y URL de Instagram (`NEXT_PUBLIC_INSTAGRAM_URL`) deben leerse desde variables de entorno con fallback seguro.

## Organización de Imágenes Reales (Instagram)
- Logo: `public/images/logoJVK/LogoJVK.png`.
- Recortes sin fondo (`thumbnail`, tira de últimos ingresos): `public/images/iPhoneSinFondo-fotos/<slug>.png`.
- Banners verticales (`images`, tarjetas, carrusel y modal): `public/images/iPhoneBanners/<slug>-<n>.webp`.
- Nombres en minúsculas, con guiones y sin espacios ni paréntesis (igual al `slug`). Se conectan en `src/data/products.ts` con `photos: { thumbnail, banners }`; un equipo sin `photos` usa el SVG de su modelo en `public/images/products/`.
- Fotos sin equipo asignado van a `_sin-asignar/` (raíz del repo, en `.gitignore`), nunca dentro de `public/`.
- Usar siempre `next/image` con `alt` descriptivo del modelo y color.

## División de Carpetas (Evitar conflictos en Git)
- **Propiedad de Dev 1 (Datos, Lógica y Tests):** `src/types/`, `src/data/`, `src/lib/`, `src/hooks/`, `src/__tests__/`
- **Propiedad de Dev 2 (UI/UX y Componentes):** `src/components/layout/`, `src/components/home/`, `src/components/catalog/`
- **Integración compartida:** `src/app/page.tsx` y `src/app/layout.tsx` (no modificar sin coordinación previa).

## Convenciones de Código
- Idioma del código (variables, tipos, archivos): **inglés**.
- Idioma de la interfaz visible para el usuario y textos: **español**.
- Componentes pequeños y enfocados en una sola responsabilidad.
- Antes de concluir cualquier tarea, correr `npm run lint` y `npm test` y verificar cero errores de TypeScript.