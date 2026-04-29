import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import PropertyCard from "@/components/properties/PropertyCard";
import { Heart } from "lucide-react";
import Link from "next/link";
import type { PropertyCardData } from "@/types";

export default async function SavedPage() {
  const session = await auth();
  if (!session?.user?.id) return null;

  const favorites = await prisma.favorite.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      property: {
        select: {
          id: true, title: true, slug: true, price: true, priceLabel: true,
          propertyType: true, listingType: true, status: true, featured: true,
          bedrooms: true, bathrooms: true, area: true, city: true, district: true,
          address: true, createdAt: true,
          images: { select: { url: true, alt: true, isPrimary: true }, take: 3 },
          _count: { select: { favorites: true } },
        },
      },
    },
  });

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
          <Heart className="w-5 h-5 text-red-500" />
        </div>
        <div>
          <h2 className="font-bold text-[var(--navy)]">Saved Properties</h2>
          <p className="text-sm text-[var(--gray-500)]">{favorites.length} saved</p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] p-12 text-center">
          <Heart className="w-12 h-12 text-[var(--gray-200)] mx-auto mb-3" />
          <h3 className="font-semibold text-[var(--navy)] mb-2">No saved properties</h3>
          <p className="text-sm text-[var(--gray-400)] mb-4">
            Browse listings and hit the ♥ icon to save them here.
          </p>
          <Link href="/buy" className="btn-primary">Browse Properties</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {favorites.map(({ property }, i) => (
            <PropertyCard key={property.id} property={property as PropertyCardData} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
