import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProperties from "@/components/home/FeaturedProperties";
import StatsSection from "@/components/home/StatsSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import type { PropertyCardData } from "@/types";

export const metadata: Metadata = {
  title: "OptimaHomes — Your Trusted Real Estate Partner in Rwanda",
  description:
    "Discover premium homes for sale and rent in Kigali, Rwanda. Browse verified listings with OptimaHomes.",
};

async function getFeaturedProperties(): Promise<PropertyCardData[]> {
  try {
    const properties = await prisma.property.findMany({
      where: { featured: true, status: "AVAILABLE" },
      take: 6,
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        title: true,
        slug: true,
        price: true,
        priceLabel: true,
        propertyType: true,
        listingType: true,
        status: true,
        featured: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
        city: true,
        district: true,
        address: true,
        createdAt: true,
        images: {
          select: { url: true, alt: true, isPrimary: true },
          orderBy: { order: "asc" },
          take: 5,
        },
        _count: { select: { favorites: true } },
      },
    });
    return properties as PropertyCardData[];
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featured = await getFeaturedProperties();

  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedProperties properties={featured} />
      <WhyChooseUs />
      <TestimonialsSection />

      {/* CTA Section */}
      <section className="py-20 gradient-hero text-white text-center">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Next Property?
          </h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8 text-lg">
            Join thousands of satisfied clients who found their perfect home through OptimaHomes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="/buy" className="btn-primary">Browse Properties for Sale</a>
            <a
              href="/rent"
              className="btn-secondary"
              style={{ borderColor: "rgba(255,255,255,0.6)", color: "white" }}
            >
              Explore Rentals
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
