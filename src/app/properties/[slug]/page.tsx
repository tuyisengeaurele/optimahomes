import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { formatPrice, formatArea, propertyWhatsAppUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import PropertyInquiryForm from "@/components/properties/PropertyInquiryForm";
import SimilarProperties from "@/components/properties/SimilarProperties";
import {
  Bed, Bath, Maximize, MapPin, Calendar, Car, Layers,
  Share2, Heart, MessageCircle, Eye, CheckCircle
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await prisma.property.findUnique({
    where: { slug },
    select: { title: true, description: true, images: { take: 1 } },
  });
  if (!property) return { title: "Property Not Found" };
  return {
    title: property.title,
    description: property.description.slice(0, 160),
    openGraph: {
      images: property.images[0] ? [property.images[0].url] : [],
    },
  };
}

async function getProperty(slug: string) {
  const property = await prisma.property.findUnique({
    where: { slug },
    include: {
      images: { orderBy: { order: "asc" } },
      agent: { select: { id: true, name: true, email: true, image: true, phone: true } },
      _count: { select: { favorites: true, inquiries: true } },
    },
  });

  if (property) {
    await prisma.property.update({
      where: { id: property.id },
      data: { views: { increment: 1 } },
    });
  }

  return property;
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const [property, session] = await Promise.all([getProperty(slug), auth()]);

  if (!property) notFound();

  const primaryImage = property.images.find((i) => i.isPrimary) ?? property.images[0];
  const otherImages = property.images.filter((i) => i.id !== primaryImage?.id).slice(0, 4);
  const waUrl = propertyWhatsAppUrl(property.title);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-[var(--border)]">
        <div className="container-custom py-3 flex items-center gap-2 text-sm text-[var(--gray-500)]">
          <Link href="/" className="hover:text-[var(--royal)]">Home</Link>
          <span>/</span>
          <Link href={property.listingType === "SALE" ? "/buy" : "/rent"} className="hover:text-[var(--royal)]">
            {property.listingType === "SALE" ? "Buy" : "Rent"}
          </Link>
          <span>/</span>
          <span className="text-[var(--foreground)] truncate max-w-48">{property.title}</span>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="bg-white rounded-[var(--radius-xl)] overflow-hidden shadow-[var(--shadow-sm)]">
              {primaryImage ? (
                <div className="grid grid-cols-4 grid-rows-2 h-[420px] gap-1">
                  <div className="col-span-3 row-span-2 relative overflow-hidden">
                    <Image
                      src={primaryImage.url}
                      alt={primaryImage.alt ?? property.title}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                  {otherImages.slice(0, 3).map((img, i) => (
                    <div key={img.id} className="relative overflow-hidden">
                      <Image src={img.url} alt={img.alt ?? property.title} fill className="object-cover hover:scale-105 transition-transform" />
                      {i === 2 && property.images.length > 5 && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-bold">
                          +{property.images.length - 5} more
                        </div>
                      )}
                    </div>
                  ))}
                  {Array.from({ length: Math.max(0, 3 - otherImages.length) }).map((_, i) => (
                    <div key={`empty-${i}`} className="bg-[var(--gray-100)]" />
                  ))}
                </div>
              ) : (
                <div className="h-96 bg-[var(--gray-100)] flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-[var(--gray-300)]" />
                </div>
              )}
            </div>

            {/* Header info */}
            <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant={property.listingType === "SALE" ? "sale" : "rent"}>
                  For {property.listingType === "SALE" ? "Sale" : "Rent"}
                </Badge>
                {property.featured && <Badge variant="featured">Featured</Badge>}
                <Badge variant={property.status === "AVAILABLE" ? "available" : property.status === "SOLD" ? "sold" : "rented"}>
                  {property.status}
                </Badge>
              </div>

              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-[var(--navy)] mb-2">{property.title}</h1>
                  <div className="flex items-center gap-1.5 text-[var(--gray-500)]">
                    <MapPin className="w-4 h-4 text-[var(--royal)]" />
                    <span>{property.address}, {property.district}, {property.city}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-[var(--royal)]">{formatPrice(property.price)}</p>
                  {property.priceLabel && <p className="text-sm text-[var(--gray-500)]">{property.priceLabel}</p>}
                </div>
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[var(--border)]">
                {property.bedrooms != null && (
                  <StatItem icon={<Bed />} label="Bedrooms" value={String(property.bedrooms)} />
                )}
                {property.bathrooms != null && (
                  <StatItem icon={<Bath />} label="Bathrooms" value={String(property.bathrooms)} />
                )}
                {property.area != null && (
                  <StatItem icon={<Maximize />} label="Area" value={formatArea(property.area)} />
                )}
                {property.garage != null && (
                  <StatItem icon={<Car />} label="Garage" value={String(property.garage)} />
                )}
                {property.floors != null && (
                  <StatItem icon={<Layers />} label="Floors" value={String(property.floors)} />
                )}
                {property.yearBuilt != null && (
                  <StatItem icon={<Calendar />} label="Year Built" value={String(property.yearBuilt)} />
                )}
                <StatItem icon={<Eye />} label="Views" value={String(property.views)} />
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  <Button variant="primary" size="lg" leftIcon={<MessageCircle className="w-4 h-4" />}>
                    WhatsApp Agent
                  </Button>
                </a>
                <Button variant="secondary" size="lg" leftIcon={<Heart className="w-4 h-4" />}>
                  Save
                </Button>
                <Button variant="outline" size="lg" leftIcon={<Share2 className="w-4 h-4" />}>
                  Share
                </Button>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
              <h2 className="text-xl font-bold text-[var(--navy)] mb-4">About This Property</h2>
              <p className="text-[var(--gray-600)] leading-relaxed whitespace-pre-line">{property.description}</p>
            </div>

            {/* Amenities */}
            {property.amenities.length > 0 && (
              <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="text-xl font-bold text-[var(--navy)] mb-4">Amenities</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2 text-sm text-[var(--gray-600)]">
                      <CheckCircle className="w-4 h-4 text-[var(--royal)] shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Agent + Inquiry */}
          <div className="space-y-5">
            {/* Agent card */}
            <div className="bg-white rounded-[var(--radius-xl)] p-6 shadow-[var(--shadow-sm)]">
              <h3 className="font-bold text-[var(--navy)] mb-4">Listed By</h3>
              <div className="flex items-center gap-3 mb-4">
                {property.agent.image ? (
                  <Image src={property.agent.image} alt={property.agent.name ?? ""} width={48} height={48} className="rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[var(--royal)] flex items-center justify-center text-white font-bold text-lg">
                    {property.agent.name?.[0] ?? "A"}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-[var(--navy)]">{property.agent.name}</p>
                  <p className="text-sm text-[var(--gray-500)]">Property Agent</p>
                </div>
              </div>
              {property.agent.phone && (
                <a href={`tel:${property.agent.phone}`} className="btn-secondary w-full text-center block mb-3">
                  {property.agent.phone}
                </a>
              )}
              <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-full text-center block">
                Chat on WhatsApp
              </a>
            </div>

            {/* Inquiry form */}
            <PropertyInquiryForm
              propertyId={property.id}
              propertyTitle={property.title}
              user={session?.user ?? null}
            />
          </div>
        </div>

        {/* Similar properties */}
        <div className="mt-12">
          <SimilarProperties
            currentId={property.id}
            listingType={property.listingType}
            city={property.city}
            propertyType={property.propertyType}
          />
        </div>
      </div>
    </div>
  );
}

function StatItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-[var(--surface)] rounded-[var(--radius)]">
      <div className="text-[var(--royal)] w-5 h-5">{icon}</div>
      <div>
        <p className="text-xs text-[var(--gray-500)]">{label}</p>
        <p className="font-semibold text-[var(--navy)] text-sm">{value}</p>
      </div>
    </div>
  );
}
