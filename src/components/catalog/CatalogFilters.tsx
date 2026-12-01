"use client";

import { X } from "lucide-react";
import type { CatalogFiltersState, StorageOption } from "@/types/product";

interface CatalogFiltersProps {
  availableModels: string[];
  availableStorages: StorageOption[];
  filters: CatalogFiltersState;
  onModelChange: (model: string | null) => void;
  onStorageChange: (storage: StorageOption | null) => void;
  onResetFilters: () => void;
  totalResults?: number;
}

const CHIP_BASE =
  "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2";
const CHIP_IDLE =
  "border-slate-200 bg-white text-[#0F172A] hover:border-[#0F2342]/40 hover:bg-[#EBF0F7]";
const CHIP_ACTIVE = "border-[#0F2342] bg-[#0F2342] text-white";

interface ChipGroupProps<T extends string> {
  label: string;
  options: T[];
  selected: T | null;
  onChange: (value: T | null) => void;
}

function ChipGroup<T extends string>({
  label,
  options,
  selected,
  onChange,
}: ChipGroupProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2">
      <span className="text-xs font-semibold tracking-wide text-slate-600 uppercase">
        {label}
      </span>
      <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
        <div className="flex w-max gap-2 md:w-auto md:flex-wrap">
          <button
            type="button"
            aria-pressed={selected === null}
            onClick={() => onChange(null)}
            className={`${CHIP_BASE} ${selected === null ? CHIP_ACTIVE : CHIP_IDLE}`}
          >
            Todos
          </button>
          {options.map((option) => {
            const active = option === selected;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? null : option)}
                className={`${CHIP_BASE} ${active ? CHIP_ACTIVE : CHIP_IDLE}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CatalogFilters({
  availableModels,
  availableStorages,
  filters,
  onModelChange,
  onStorageChange,
  onResetFilters,
  totalResults,
}: CatalogFiltersProps) {
  const hasActiveFilters =
    filters.model !== null ||
    filters.storage !== null ||
    filters.search.trim() !== "";

  return (
    <div className="flex flex-col gap-4">
      <ChipGroup
        label="Modelo"
        options={availableModels}
        selected={filters.model}
        onChange={onModelChange}
      />
      <ChipGroup
        label="Almacenamiento"
        options={availableStorages}
        selected={filters.storage}
        onChange={onStorageChange}
      />
      <div className="flex min-h-9 items-center justify-between gap-3">
        {totalResults !== undefined ? (
          <p aria-live="polite" className="text-sm text-slate-600">
            {totalResults} {totalResults === 1 ? "equipo" : "equipos"}
          </p>
        ) : (
          <span />
        )}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-[#0F2342] outline-none transition-colors hover:bg-[#EBF0F7] focus-visible:ring-2 focus-visible:ring-[#0F2342]"
          >
            <X aria-hidden="true" className="size-4" />
            Limpiar filtros
          </button>
        )}
      </div>
    </div>
  );
}
