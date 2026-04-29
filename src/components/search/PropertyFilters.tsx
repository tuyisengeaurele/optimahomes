"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/Select";

const CITIES = ["Kigali", "Musanze", "Rubavu", "Huye", "Muhanga", "Nyagatare", "Rusizi", "Karongi"];
const PROPERTY_TYPES = [
  { value: "HOUSE", label: "House" },
  { value: "APARTMENT", label: "Apartment" },
  { value: "VILLA", label: "Villa" },
  { value: "LAND", label: "Land" },
  { value: "COMMERCIAL", label: "Commercial" },
  { value: "TOWNHOUSE", label: "Townhouse" },
];
const PRICE_RANGES = [
  { value: "", label: "Any Price" },
  { value: "0-50000000", label: "Under 50M RWF" },
  { value: "50000000-100000000", label: "50M – 100M RWF" },
  { value: "100000000-200000000", label: "100M – 200M RWF" },
  { value: "200000000-500000000", label: "200M – 500M RWF" },
  { value: "500000000-", label: "Over 500M RWF" },
];
const BEDROOMS = ["1", "2", "3", "4", "5+"];
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "views", label: "Most Viewed" },
];

export default function PropertyFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      params.set("page", "1");
      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  const clearAll = () => router.push(pathname);

  const hasFilters =
    searchParams.has("city") ||
    searchParams.has("propertyType") ||
    searchParams.has("price") ||
    searchParams.has("bedrooms");

  const parsePriceRange = (value: string) => {
    const [min, max] = value.split("-");
    return { min, max };
  };

  return (
    <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-5 shadow-[var(--shadow-sm)]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-[var(--navy)] font-semibold">
          <SlidersHorizontal className="w-4 h-4" />
          Filters
        </div>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* City */}
        <Select
          value={searchParams.get("city") ?? ""}
          onValueChange={(v) => updateParam("city", v)}
        >
          <SelectTrigger className="h-10 text-sm">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Cities</SelectItem>
            {CITIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>

        {/* Type */}
        <Select
          value={searchParams.get("propertyType") ?? ""}
          onValueChange={(v) => updateParam("propertyType", v)}
        >
          <SelectTrigger className="h-10 text-sm">
            <SelectValue placeholder="Property Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any Type</SelectItem>
            {PROPERTY_TYPES.map((t) => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
          </SelectContent>
        </Select>

        {/* Price */}
        <Select
          value={searchParams.get("price") ?? ""}
          onValueChange={(v) => {
            if (!v) {
              updateParam("minPrice", "");
              updateParam("maxPrice", "");
              updateParam("price", "");
            } else {
              const { min, max } = parsePriceRange(v);
              const params = new URLSearchParams(searchParams.toString());
              if (min) params.set("minPrice", min);
              if (max) params.set("maxPrice", max);
              params.set("price", v);
              params.set("page", "1");
              router.push(`${pathname}?${params.toString()}`);
            }
          }}
        >
          <SelectTrigger className="h-10 text-sm">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            {PRICE_RANGES.map((p) => <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>)}
          </SelectContent>
        </Select>

        {/* Bedrooms */}
        <Select
          value={searchParams.get("bedrooms") ?? ""}
          onValueChange={(v) => updateParam("bedrooms", v)}
        >
          <SelectTrigger className="h-10 text-sm">
            <SelectValue placeholder="Bedrooms" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any Beds</SelectItem>
            {BEDROOMS.map((b) => (
              <SelectItem key={b} value={b === "5+" ? "5" : b}>{b} Bed{b !== "1" ? "s" : ""}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Sort */}
        <Select
          value={searchParams.get("sort") ?? "newest"}
          onValueChange={(v) => updateParam("sort", v)}
        >
          <SelectTrigger className="h-10 text-sm">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((s) => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
          </SelectContent>
        </Select>

        {/* Featured toggle */}
        <Button
          variant={searchParams.get("featured") === "true" ? "primary" : "outline"}
          size="sm"
          className="h-10 text-sm"
          onClick={() =>
            updateParam("featured", searchParams.get("featured") === "true" ? "" : "true")
          }
        >
          ✦ Featured Only
        </Button>
      </div>
    </div>
  );
}
