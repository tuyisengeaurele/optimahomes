"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Heart, Eye } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn, formatPrice, formatArea } from "@/lib/utils";
import { useFavoritesStore } from "@/store/useStore";
import type { PropertyCardData } from "@/types";

interface PropertyCardProps {
  property: PropertyCardData;
  index?: number;
}

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  const [imgError, setImgError] = useState(false);
  const { toggleLocalFavorite, isLocalFavorite } = useFavoritesStore();
  const isFav = isLocalFavorite(property.id);

  const primaryImage =
    property.images.find((img) => img.isPrimary) ?? property.images[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
    >
      <Link href={`/properties/${property.slug}`} className="group block card-elevated overflow-hidden">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--gray-100)]">
          {primaryImage && !imgError ? (
            <Image
              src={primaryImage.url}
              alt={primaryImage.alt ?? property.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              onError={() => setImgError(true)}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[var(--sky)] to-[var(--gray-200)]">
              <MapPin className="w-12 h-12 text-[var(--royal)]/30" />
            </div>
          )}

          {/* Overlay badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            <Badge variant={property.listingType === "SALE" ? "sale" : "rent"}>
              {property.listingType === "SALE" ? "For Sale" : "For Rent"}
            </Badge>
            {property.featured && <Badge variant="featured">Featured</Badge>}
          </div>

          {/* Favorite button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleLocalFavorite(property.id);
            }}
            className={cn(
              "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-sm",
              isFav
                ? "bg-red-500 text-white"
                : "bg-white/80 text-[var(--gray-500)] hover:bg-white hover:text-red-500"
            )}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("w-4 h-4", isFav && "fill-current")} />
          </button>

          {/* Image count */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/60 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              <Eye className="w-3 h-3" />
              {property.images.length}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-[var(--foreground)] text-base leading-snug group-hover:text-[var(--royal)] transition-colors line-clamp-2">
              {property.title}
            </h3>
          </div>

          <div className="flex items-center gap-1.5 text-sm text-[var(--gray-500)] mb-3">
            <MapPin className="w-3.5 h-3.5 text-[var(--royal)] shrink-0" />
            <span className="truncate">{property.district}, {property.city}</span>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-[var(--gray-600)] mb-4">
            {property.bedrooms != null && (
              <span className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-[var(--royal)]/70" />
                {property.bedrooms}
              </span>
            )}
            {property.bathrooms != null && (
              <span className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-[var(--royal)]/70" />
                {property.bathrooms}
              </span>
            )}
            {property.area != null && (
              <span className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-[var(--royal)]/70" />
                {formatArea(property.area)}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
            <div>
              <p className="font-bold text-[var(--navy)] text-lg">
                {formatPrice(property.price)}
              </p>
              {property.priceLabel && (
                <p className="text-xs text-[var(--gray-500)]">{property.priceLabel}</p>
              )}
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--gray-100)] text-[var(--gray-600)] capitalize">
              {property.propertyType.toLowerCase()}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
