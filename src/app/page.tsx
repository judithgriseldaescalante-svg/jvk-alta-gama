import { Suspense } from "react";
import { CatalogSkeleton } from "@/components/home/CatalogSkeleton";
import { HomeClient } from "@/components/home/HomeClient";

export default function Home() {
  // `useCatalogFilters` uses `useSearchParams`, which needs a Suspense boundary.
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <HomeClient />
    </Suspense>
  );
}
