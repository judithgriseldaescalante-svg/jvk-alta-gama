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

## Reglas de Negocio Innegociables
1. **100% Equipos Usados:** Todos los dispositivos del catálogo son usados. Nunca mostrar etiquetas de "Nuevo". El badge superior indica condición de disponibilidad(`Disponible`, `Agotado`) junto con el porcentaje real de salud de batería y almacenamiento.
2. **Modal "Más info":** Al hacer clic en "Más info" en cualquier tarjeta, se abre una ventana emergente (`Dialog` de shadcn/ui) con la ficha completa del equipo, galería de fotos y CTA principal a WhatsApp. El fondo debe opacarse con desenfoque (`bg-black/60 backdrop-blur-sm`).
3. **Navegación Mobile (Píldora flotante estilo Apple):** En pantallas móviles (`md:hidden`), la navegación inferior es una barra flotante con forma de píldora (`rounded-full`), separada del borde inferior (`bottom-4`), con efecto cristal translúcido (`backdrop-blur-xl`, fondo semitransparente y borde sutil). Incluye 3 acciones: **Home**, **Catálogo** (scroll suave a `#catalogo`) y **Buscador** (abre/enfoca búsqueda).
4. **Footer con margen inferior seguro:** Debe incluir bloques de confianza para compra de usados (verificación, garantía, aviso legal de marca independiente no afiliada a Apple) y una firma discreta de los desarrolladores al pie. En móvil debe tener suficiente `padding-bottom` (ej. `pb-28`) para que la píldora flotante nunca tape el contenido.
5. **Seguridad en enlaces externos:** Todo enlace a WhatsApp, Instagram o portafolios abierto en nueva pestaña debe llevar `target="_blank" rel="noopener noreferrer"`.
6. **Variables de entorno:** Número de WhatsApp (`NEXT_PUBLIC_WHATSAPP_NUMBER`) y URL de Instagram (`NEXT_PUBLIC_INSTAGRAM_URL`) deben leerse desde variables de entorno con un valor de respaldo seguro para desarrollo local.

## Estética y UX
- Diseño limpio, minimalista y de alto contraste inspirado en Apple (tipografía clara, espacios generosos, bordes suaves).
- Mobile-First: el carrusel con efecto de expansión al pasar el mouse en escritorio (*hover accordion*) debe adaptarse de forma táctil y fluida en dispositivos móviles sin requerir *hover*.
- Optimización: usar `next/image` siempre que sea posible y cuidar el contraste y la accesibilidad (`aria-label`, HTML semántico).

## División de Carpetas (Evitar conflictos en Git)
- **Propiedad de Dev 1 (Datos, Lógica y Tests):** `types/`, `data/`, `lib/`, `hooks/`, `__tests__/`
- **Propiedad de Dev 2 (UI/UX y Componentes):** `components/layout/`, `components/home/`, `components/catalog/`
- **Integración compartida:** `app/page.tsx` y `app/layout.tsx` (no modificar sin coordinación previa).

## Convenciones de Código
- Idioma del código (variables, tipos, archivos): **inglés**.
- Idioma de la interfaz visible para el usuario y textos: **español**.
- Componentes pequeños y enfocados en una sola responsabilidad; evitar archivos monolíticos.
- Antes de concluir cualquier tarea, correr `npm run lint` y `npm test` y verificar que no haya errores de TypeScript.