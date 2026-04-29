"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PropertyCard from "@/components/properties/PropertyCard";
import { Button } from "@/components/ui/Button";
import type { PropertyCardData } from "@/types";

interface FeaturedPropertiesProps {
  properties: PropertyCardData[];
}

export default function FeaturedProperties({ properties }: FeaturedPropertiesProps) {
  return (
    <section className="py-20 bg-white">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="section-label">✦ Featured Properties</span>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mt-2">
              Handpicked Premium Listings
            </h2>
            <p className="text-[var(--gray-500)] mt-2 max-w-lg">
              Our curated selection of the finest properties across Rwanda — from luxury
              villas to modern city apartments.
            </p>
          </div>
          <Link href="/buy?featured=true">
            <Button variant="secondary" size="md" rightIcon={<ArrowRight className="w-4 h-4" />}>
              View All
            </Button>
          </Link>
        </motion.div>

        {/* Grid */}
        {properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-[var(--gray-400)]">
            <p className="text-lg">No featured properties yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  );
}
