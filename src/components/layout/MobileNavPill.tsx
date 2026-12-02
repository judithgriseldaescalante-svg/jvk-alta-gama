"use client";

import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
  type Ref,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Home, LayoutGrid, Search, X } from "lucide-react";

type NavSection = "home" | "catalog";

interface MobileNavPillProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  activeSection?: NavSection;
}

// Distancia (px) al borde superior del viewport desde la que "Catálogo" pasa a activo.
const CATALOG_ACTIVE_OFFSET = 120;

function scrollToCatalog() {
  document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
}

interface PillButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
  icon: ReactNode;
  badge?: boolean;
  expanded?: boolean;
  controls?: string;
  buttonRef?: Ref<HTMLButtonElement>;
}

function PillButton({
  label,
  active,
  onClick,
  icon,
  badge,
  expanded,
  controls,
  buttonRef,
}: PillButtonProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      aria-current={active && expanded === undefined ? "true" : undefined}
      aria-expanded={expanded}
      aria-controls={controls}
      className={`flex min-h-11 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-1 ${
        active
          ? "bg-[#0F2342]/92 text-white shadow-[0_4px_12px_rgba(15,35,66,0.28),inset_0_1px_0_rgba(255,255,255,0.22)]"
          : "text-[#0F2342] hover:bg-white/40"
      }`}
    >
      <span className="relative flex">
        {icon}
        {badge && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-1 size-2 rounded-full bg-[#0F2342] ring-2 ring-white"
          />
        )}
      </span>
      <span>{label}</span>
      {badge && <span className="sr-only">(hay un filtro activo)</span>}
    </button>
  );
}

export function MobileNavPill({
  searchValue,
  onSearchChange,
  onSearchSubmit,
  activeSection,
}: MobileNavPillProps) {
  const reduceMotion = useReducedMotion();
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrollSection, setScrollSection] = useState<NavSection>("home");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const section = activeSection ?? scrollSection;
  const hasFilter = searchValue.trim() !== "";

  // Sección activa por posición de scroll (Catálogo hasta el final de la página).
  useEffect(() => {
    if (activeSection !== undefined) return;
    function update() {
      const catalog = document.getElementById("catalogo");
      if (!catalog) {
        setScrollSection("home");
        return;
      }
      setScrollSection(
        catalog.getBoundingClientRect().top <= CATALOG_ACTIVE_OFFSET
          ? "catalog"
          : "home",
      );
    }
    const frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [activeSection]);

  // Cerrar al tocar fuera y con Escape mientras el panel está abierto.
  useEffect(() => {
    if (!searchOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setSearchOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSearchOpen(false);
        searchButtonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [searchOpen]);

  function handleHome() {
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCatalog() {
    setSearchOpen(false);
    scrollToCatalog();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(searchValue);
    } else {
      scrollToCatalog();
    }
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  function handleClear() {
    onSearchChange("");
    inputRef.current?.focus();
  }

  function closePanel() {
    setSearchOpen(false);
    searchButtonRef.current?.focus();
  }

  const enter = reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 };
  const shown = reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 };
  const panelTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: "easeOut" as const };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 md:hidden"
    >
      {/* Contenedor estático centrado: Framer Motion no pisa el translate. */}
      <div className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-[calc(100vw-2rem)] max-w-[22rem] -translate-x-1/2">
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              key="search-panel"
              id="mobile-search-panel"
              initial={enter}
              animate={shown}
              exit={enter}
              transition={panelTransition}
              className="pointer-events-auto rounded-2xl border border-white/80 bg-linear-to-b from-white/85 to-white/72 p-2 shadow-[0_16px_40px_rgba(15,35,66,0.25),inset_0_1px_1px_rgba(255,255,255,0.95)] ring-1 ring-[#0F2342]/10 backdrop-blur-2xl backdrop-saturate-200"
            >
              <form
                role="search"
                onSubmit={handleSubmit}
                className="flex items-center gap-1"
              >
                <div className="relative flex-1">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    ref={inputRef}
                    type="text"
                    inputMode="search"
                    enterKeyHint="search"
                    autoFocus
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Buscar iPhone..."
                    aria-label="Buscar iPhone"
                    className="h-11 w-full rounded-full border border-transparent bg-[#F5F5F7] pr-10 pl-9 text-base text-[#0F172A] transition-colors outline-none placeholder:text-slate-500 focus:border-[#0F2342] focus:bg-white"
                  />
                  {hasFilter && (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label="Limpiar búsqueda"
                      className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:text-[#0F2342]"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={closePanel}
                  aria-label="Cerrar búsqueda"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full text-[#0F2342] transition-colors hover:bg-[#EBF0F7]"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.nav
        aria-label="Navegación móvil"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { type: "spring", stiffness: 380, damping: 32 }
        }
        className="flex items-center gap-1 rounded-full border border-white/75 bg-linear-to-b from-white/70 via-white/55 to-white/55 p-1.5 shadow-[0_12px_32px_rgba(15,35,66,0.22),inset_0_1px_1px_rgba(255,255,255,0.95),inset_0_-1px_1px_rgba(15,35,66,0.08)] ring-1 ring-[#0F2342]/10 backdrop-blur-2xl backdrop-saturate-200"
      >
        <PillButton
          label="Inicio"
          active={!searchOpen && section === "home"}
          onClick={handleHome}
          icon={<Home className="size-5" aria-hidden="true" />}
        />
        <PillButton
          label="Catálogo"
          active={!searchOpen && section === "catalog"}
          onClick={handleCatalog}
          icon={<LayoutGrid className="size-5" aria-hidden="true" />}
        />
        <PillButton
          buttonRef={searchButtonRef}
          label="Buscar"
          active={searchOpen}
          expanded={searchOpen}
          controls="mobile-search-panel"
          badge={hasFilter && !searchOpen}
          onClick={() => setSearchOpen((open) => !open)}
          icon={<Search className="size-5" aria-hidden="true" />}
        />
      </motion.nav>
    </div>
  );
}
