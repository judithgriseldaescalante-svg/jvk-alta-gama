"use client";

import { useMemo } from "react";
import Image from "next/image";
import type { Product } from "@/types/product";

interface LatestArrivalsStripProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  limit?: number;
  recentCount?: number;
}

export function LatestArrivalsStrip({
  products,
  onSelectProduct,
  limit = 10,
  recentCount = 3,
}: LatestArrivalsStripProps) {
  const latest = useMemo(
    () =>
      products
        .filter((p) => p.status === "disponible")
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, limit),
    [products, limit],
  );

  if (latest.length === 0) return null;

  return (
    <section aria-label="Últimos ingresos" className="bg-[#F5F5F7]">
      <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="mx-auto flex w-max items-start gap-6 px-4 py-4">
          {latest.map((product, index) => (
            <li key={product.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="group flex w-24 flex-col items-center gap-2 rounded-xl p-1 text-center outline-none focus-visible:ring-2 focus-visible:ring-[#0F2342]"
              >
                <span className="relative block size-20">
                  <Image
                    src={product.thumbnail}
                    alt={`${product.model} ${product.color}`}
                    fill
                    sizes="80px"
                    loading={index === 0 ? "eager" : undefined}
                    className="object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </span>
                <span className="text-xs leading-tight font-medium text-[#0F172A] group-hover:text-[#1A365D]">
                  {product.model}
                </span>
                {index < recentCount && (
                  <span className="rounded-full bg-[#EBF0F7] px-2 py-0.5 text-[10px] font-semibold tracking-wide text-[#0F2342]">
                    Ingreso
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
