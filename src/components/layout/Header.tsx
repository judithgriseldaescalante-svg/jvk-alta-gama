"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";

interface HeaderProps {
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  whatsappUrl?: string;
}

const FALLBACK_WHATSAPP_NUMBER = "5490000000000";

export function Header({
  searchValue,
  onSearchChange,
  onSearchSubmit,
  whatsappUrl,
}: HeaderProps) {
  const [internalValue, setInternalValue] = useState("");
  const value = searchValue ?? internalValue;

  const resolvedWhatsappUrl =
    whatsappUrl ??
    `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || FALLBACK_WHATSAPP_NUMBER}`;

  function handleChange(next: string) {
    if (searchValue === undefined) setInternalValue(next);
    onSearchChange?.(next);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(value);
      return;
    }
    document
      .getElementById("catalogo")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <a href="#" className="flex shrink-0 items-center gap-2">
          <Image
            src="/images/logoJVK/LogoJVK.png"
            alt="JVK Alta Gama"
            width={500}
            height={500}
            preload
            className="h-9 w-9 object-contain"
          />
          <span className="text-base font-semibold tracking-tight text-[#0F2342]">
            JVK Alta Gama
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-6 md:flex"
        >
          <a
            href="#"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[#1A365D]"
          >
            Inicio
          </a>
          <a
            href="#catalogo"
            className="text-sm font-medium text-slate-600 transition-colors hover:text-[#1A365D]"
          >
            Catálogo
          </a>
          <form role="search" onSubmit={handleSubmit} className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-500"
            />
            <input
              type="text"
              value={value}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Buscar iPhone..."
              aria-label="Buscar iPhone"
              className="h-9 w-64 rounded-full border border-transparent bg-[#F5F5F7] pr-9 pl-9 text-sm text-[#0F172A] transition-colors outline-none placeholder:text-slate-500 focus:border-[#0F2342] focus:bg-white"
            />
            {value && (
              <button
                type="button"
                onClick={() => handleChange("")}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:text-[#0F2342]"
              >
                <X className="size-4" />
              </button>
            )}
          </form>
        </nav>

        <a
          href={resolvedWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribinos por WhatsApp"
          className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#16A34A] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D] sm:px-4"
        >
          <WhatsAppIcon className="size-5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
