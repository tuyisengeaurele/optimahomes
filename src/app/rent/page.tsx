import type { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertyFilters from "@/components/search/PropertyFilters";
import { Input } from "@/components/ui/Input";
import { Search } from "lucide-react";
import type { PropertyCardData } from "@/types";
import type { Prisma } from "@prisma/client";

export const metadata: Metadata = {
  title: "Properties for Rent in Rwanda",
  description: "Find the perfect rental — apartments, houses, and villas across Rwanda.",
};

interface SearchParams {
  q?: string;
  city?: string;
  propertyType?: string;
  minPrice?: string;
  maxPrice?: string;
  bedrooms?: string;
  featured?: string;
  sort?: string;
  page?: string;
}

async function getProperties(params: SearchParams): Promise<{ data: PropertyCardData[]; total: number }> {
  try {
    const where: Prisma.PropertyWhereInput = {
      listingType: "RENT",
      status: "AVAILABLE",
    };

    if (params.q) {
      where.OR = [
        { title: { contains: params.q, mode: "insensitive" } },
        { city: { contains: params.q, mode: "insensitive" } },
        { district: { contains: params.q, mode: "insensitive" } },
      ];
    }
    if (params.city) where.city = { equals: params.city, mode: "insensitive" };
    if (params.propertyType) where.propertyType = params.propertyType as never;
    if (params.featured === "true") where.featured = true;
    if (params.minPrice || params.maxPrice) {
      where.price = {};
      if (params.minPrice) where.price.gte = Number(params.minPrice);
      if (params.maxPrice) where.price.lte = Number(params.maxPrice);
    }
    if (params.bedrooms) where.bedrooms = { gte: Number(params.bedrooms) };

    const sortMap: Record<string, Prisma.PropertyOrderByWithRelationInput> = {
      newest: { createdAt: "desc" },
      oldest: { createdAt: "asc" },
      price_asc: { price: "asc" },
      price_desc: { price: "desc" },
      views: { views: "desc" },
    };

    const page = Math.max(1, Number(params.page ?? 1));
    const limit = 12;
    const skip = (page - 1) * limit;

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        take: limit,
        skip,
        orderBy: sortMap[params.sort ?? "newest"] ?? { createdAt: "desc" },
        select: {
          id: true, title: true, slug: true, price: true, priceLabel: true,
          propertyType: true, listingType: true, status: true, featured: true,
          bedrooms: true, bathrooms: true, area: true, city: true, district: true,
          address: true, createdAt: true,
          images: { select: { url: true, alt: true, isPrimary: true }, orderBy: { order: "asc" }, take: 3 },
          _count: { select: { favorites: true } },
        },
      }),
      prisma.property.count({ where }),
    ]);

    return { data: properties as PropertyCardData[], total };
  } catch {
    return { data: [], total: 0 };
  }
}

interface RentPageProps {
  searchParams: Promise<SearchParams>;
}

export default async function RentPage({ searchParams }: RentPageProps) {
  const params = await searchParams;
  const { data: properties, total } = await getProperties(params);
  const page = Math.max(1, Number(params.page ?? 1));
  const limit = 12;
  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <div className="py-14 text-white" style={{ background: "linear-gradient(135deg, #065f46 0%, #10B981 100%)" }}>
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Properties for Rent</h1>
          <p className="text-white/70">
            {total > 0 ? `${total} rental properties available` : "Browse our rentals"}
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        <form className="mb-4" action="/rent" method="GET">
          {Object.entries(params).filter(([k]) => k !== "q").map(([k, v]) => (
            <input key={k} type="hidden" name={k} value={v as string} />
          ))}
          <Input
            name="q"
            defaultValue={params.q}
            placeholder="Search rental properties..."
            leftIcon={<Search className="w-4 h-4" />}
            className="max-w-xl"
          />
        </form>

        <Suspense>
          <PropertyFilters />
        </Suspense>

        <div className="mt-8">
          {properties.length > 0 ? (
            <>
              <p className="text-sm text-[var(--gray-500)] mb-5">
                Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of {total} results
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property, i) => (
                  <PropertyCard key={property.id} property={property} index={i} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <a
                      key={p}
                      href={`/rent?${new URLSearchParams({ ...params, page: String(p) }).toString()}`}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                        p === page
                          ? "bg-[#10B981] text-white"
                          : "bg-white border border-[var(--border)] text-[var(--gray-600)] hover:border-[#10B981] hover:text-[#10B981]"
                      }`}
                    >
                      {p}
                    </a>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-24">
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-xl font-semibold text-[var(--navy)] mb-2">No rentals found</h3>
              <p className="text-[var(--gray-500)]">Try adjusting your search filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
