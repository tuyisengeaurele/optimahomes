import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  price: z.number().positive("Price must be positive"),
  priceLabel: z.string().optional(),
  propertyType: z.enum(["HOUSE", "APARTMENT", "VILLA", "LAND", "COMMERCIAL", "TOWNHOUSE"]),
  listingType: z.enum(["SALE", "RENT"]),
  status: z.enum(["AVAILABLE", "SOLD", "RENTED", "PENDING"]).default("AVAILABLE"),
  featured: z.boolean().default(false),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  area: z.number().positive().optional(),
  floors: z.number().int().min(1).optional(),
  yearBuilt: z.number().int().min(1900).max(new Date().getFullYear() + 1).optional(),
  garage: z.number().int().min(0).optional(),
  address: z.string().min(5, "Address is required"),
  city: z.string().min(2, "City is required"),
  district: z.string().min(2, "District is required"),
  country: z.string().default("Rwanda"),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  amenities: z.array(z.string()).default([]),
  videoUrl: z.string().url().optional().or(z.literal("")),
  virtualTourUrl: z.string().url().optional().or(z.literal("")),
});

export const inquirySchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
  propertyId: z.string().cuid("Invalid property"),
});

export const searchSchema = z.object({
  q: z.string().optional(),
  listingType: z.enum(["SALE", "RENT"]).optional(),
  propertyType: z.enum(["HOUSE", "APARTMENT", "VILLA", "LAND", "COMMERCIAL", "TOWNHOUSE"]).optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  minBedrooms: z.number().int().optional(),
  maxBedrooms: z.number().int().optional(),
  minBathrooms: z.number().int().optional(),
  minArea: z.number().optional(),
  maxArea: z.number().optional(),
  featured: z.boolean().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(50).default(12),
  sort: z.enum(["newest", "oldest", "price_asc", "price_desc", "views"]).default("newest"),
});

export type PropertyInput = z.infer<typeof propertySchema>;
export type InquiryInput = z.infer<typeof inquirySchema>;
export type SearchInput = z.infer<typeof searchSchema>;
