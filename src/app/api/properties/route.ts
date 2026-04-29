import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { propertySchema } from "@/lib/validations/property";
import { slugify } from "@/lib/utils";
import { z } from "zod";
import type { Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const listingType = searchParams.get("listingType");
    const city = searchParams.get("city");
    const featured = searchParams.get("featured");
    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const limit = Math.min(50, Number(searchParams.get("limit") ?? 12));

    const where: Prisma.PropertyWhereInput = { status: "AVAILABLE" };
    if (listingType) where.listingType = listingType as never;
    if (city) where.city = { equals: city, mode: "insensitive" };
    if (featured === "true") where.featured = true;

    const [properties, total] = await Promise.all([
      prisma.property.findMany({
        where,
        take: limit,
        skip: (page - 1) * limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true, title: true, slug: true, price: true, priceLabel: true,
          propertyType: true, listingType: true, status: true, featured: true,
          bedrooms: true, bathrooms: true, area: true, city: true, district: true,
          address: true, createdAt: true,
          images: { select: { url: true, alt: true, isPrimary: true }, take: 3 },
        },
      }),
      prisma.property.count({ where }),
    ]);

    return NextResponse.json({
      data: properties,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch properties" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const role = (session.user as { role?: string }).role;
    if (role !== "ADMIN" && role !== "AGENT") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const data = propertySchema.parse(body);

    let slug = slugify(data.title);
    const existing = await prisma.property.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    const property = await prisma.property.create({
      data: {
        ...data,
        slug,
        agentId: session.user.id,
        videoUrl: data.videoUrl || null,
        virtualTourUrl: data.virtualTourUrl || null,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "CREATE",
        entity: "Property",
        entityId: property.id,
        newData: data,
      },
    });

    return NextResponse.json({ success: true, data: property }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create property" }, { status: 500 });
  }
}
