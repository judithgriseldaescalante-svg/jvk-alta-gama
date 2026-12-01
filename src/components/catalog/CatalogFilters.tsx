"use client";

import { X } from "lucide-react";
import type { CatalogFiltersState, StorageOption } from "@/types/product";

export type PriceRangeId = "lte-500k" | "500k-800k" | "gte-800k";

export const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: "lte-500k", label: "Hasta $500.000" },
  { id: "500k-800k", label: "$500.000 – $800.000" },
  { id: "gte-800k", label: "$800.000 o más" },
];

/** Rangos inclusivos en ARS: 500.000 y 800.000 pertenecen a dos rangos. */
export function matchesPriceRange(price: number, range: PriceRangeId): boolean {
  switch (range) {
    case "lte-500k":
      return price <= 500000;
    case "500k-800k":
      return price >= 500000 && price <= 800000;
    case "gte-800k":
      return price >= 800000;
  }
}

interface CatalogFiltersProps {
  availableModels: string[];
  availableStorages: StorageOption[];
  filters: CatalogFiltersState;
  onModelChange: (model: string | null) => void;
  onStorageChange: (storage: StorageOption | null) => void;
  onResetFilters: () => void;
  totalResults?: number;
  selectedPriceRange?: PriceRangeId | null;
  onPriceRangeChange?: (range: PriceRangeId | null) => void;
}

const CHIP_BASE =
  "shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#0F2342] focus-visible:ring-offset-2";
const CHIP_IDLE =
  "border-slate-200 bg-white text-[#0F172A] hover:border-[#0F2342]/40 hover:bg-[#EBF0F7]";
const CHIP_ACTIVE = "border-[#0F2342] bg-[#0F2342] text-white";

interface ChipOption<T extends string> {
  value: T;
  label: string;
}

interface ChipGroupProps<T extends string> {
  label: string;
  options: ChipOption<T>[];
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
            const active = option.value === selected;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? null : option.value)}
                className={`${CHIP_BASE} ${active ? CHIP_ACTIVE : CHIP_IDLE}`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const asOptions = <T extends string>(values: T[]): ChipOption<T>[] =>
  values.map((value) => ({ value, label: value }));

export function CatalogFilters({
  availableModels,
  availableStorages,
  filters,
  onModelChange,
  onStorageChange,
  onResetFilters,
  totalResults,
  selectedPriceRange = null,
  onPriceRangeChange,
}: CatalogFiltersProps) {
  const hasActiveFilters =
    filters.model !== null ||
    filters.storage !== null ||
    selectedPriceRange !== null ||
    filters.search.trim() !== "";

  return (
    <div className="flex flex-col gap-4">
      <ChipGroup
        label="Modelo"
        options={asOptions(availableModels)}
        selected={filters.model}
        onChange={onModelChange}
      />
      <ChipGroup
        label="Almacenamiento"
        options={asOptions(availableStorages)}
        selected={filters.storage}
        onChange={onStorageChange}
      />
      {onPriceRangeChange && (
        <ChipGroup
          label="Precio"
          options={PRICE_RANGES.map(({ id, label }) => ({
            value: id,
            label,
          }))}
          selected={selectedPriceRange}
          onChange={onPriceRangeChange}
        />
      )}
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
