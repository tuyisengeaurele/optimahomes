import type { Property, PropertyImage, User, Inquiry, Favorite } from "@prisma/client";

export type PropertyWithImages = Property & {
  images: PropertyImage[];
  agent: Pick<User, "id" | "name" | "email" | "image" | "phone">;
  _count?: { favorites: number; inquiries: number };
};

export type PropertyCardData = Pick<
  Property,
  | "id"
  | "title"
  | "slug"
  | "price"
  | "priceLabel"
  | "propertyType"
  | "listingType"
  | "status"
  | "featured"
  | "bedrooms"
  | "bathrooms"
  | "area"
  | "city"
  | "district"
  | "address"
  | "createdAt"
> & {
  images: Pick<PropertyImage, "url" | "alt" | "isPrimary">[];
  _count?: { favorites: number };
};

export type UserProfile = Pick<
  User,
  "id" | "name" | "email" | "image" | "role" | "phone" | "bio" | "createdAt"
>;

export type InquiryWithProperty = Inquiry & {
  property: Pick<Property, "id" | "title" | "slug" | "city">;
};

export type FavoriteWithProperty = Favorite & {
  property: PropertyCardData;
};

export type PaginatedResult<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ApiResponse<T = unknown> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export type PropertyFilters = {
  listingType?: "SALE" | "RENT";
  propertyType?: string;
  city?: string;
  district?: string;
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  maxBedrooms?: number;
  featured?: boolean;
  sort?: "newest" | "oldest" | "price_asc" | "price_desc" | "views";
};
