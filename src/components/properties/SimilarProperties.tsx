import { prisma } from "@/lib/prisma";
import type { ListingType, PropertyType } from "@prisma/client";
import PropertyCard from "./PropertyCard";
import type { PropertyCardData } from "@/types";

interface Props {
  currentId: string;
  listingType: ListingType;
  city: string;
  propertyType: PropertyType;
}

export default async function SimilarProperties({ currentId, listingType, city, propertyType }: Props) {
  try {
    const similar = await prisma.property.findMany({
      where: {
        id: { not: currentId },
        listingType,
        status: "AVAILABLE",
        OR: [{ city }, { propertyType }],
      },
      take: 3,
      orderBy: { createdAt: "desc" },
      select: {
        id: true, title: true, slug: true, price: true, priceLabel: true,
        propertyType: true, listingType: true, status: true, featured: true,
        bedrooms: true, bathrooms: true, area: true, city: true, district: true,
        address: true, createdAt: true,
        images: { select: { url: true, alt: true, isPrimary: true }, take: 1 },
        _count: { select: { favorites: true } },
      },
    });

    if (similar.length === 0) return null;

    return (
      <div>
        <h2 className="text-2xl font-bold text-[var(--navy)] mb-6">Similar Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {similar.map((p, i) => (
            <PropertyCard key={p.id} property={p as PropertyCardData} index={i} />
          ))}
        </div>
      </div>
    );
  } catch {
    return null;
  }
}
