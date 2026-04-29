"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, MapPin, Home, Building2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

const CITIES = ["Kigali", "Musanze", "Rubavu", "Huye", "Muhanga", "Nyagatare"];

export default function HeroSection() {
  const router = useRouter();
  const [listingType, setListingType] = useState<"SALE" | "RENT">("SALE");
  const [city, setCity] = useState("");
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const base = listingType === "SALE" ? "/buy" : "/rent";
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (city) params.set("city", city);
    router.push(`${base}?${params.toString()}`);
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80')`,
        }}
      />
      <div className="hero-overlay absolute inset-0" />

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(26,86,232,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(26,86,232,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 container-custom w-full py-20">
        <motion.div
          className="text-center text-white max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#4A7FF5] animate-pulse" />
            Rwanda&apos;s #1 Premium Real Estate Platform
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
          >
            Find Your Perfect{" "}
            <span
              className="relative"
              style={{
                background: "linear-gradient(135deg, #4A7FF5 0%, #1A56E8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Dream Home
            </span>{" "}
            in Rwanda
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl text-white/75 max-w-2xl mx-auto mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Explore thousands of premium properties for sale and rent across
            Kigali and Rwanda. Your trusted partner in luxury real estate.
          </motion.p>

          {/* Search Box */}
          <motion.div
            className="glass-card max-w-3xl mx-auto p-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            {/* Tabs */}
            <div className="flex p-1 bg-white/10 rounded-[var(--radius-lg)] mb-3">
              {(["SALE", "RENT"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setListingType(type)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-[var(--radius)] text-sm font-semibold transition-all duration-200 ${
                    listingType === type
                      ? "bg-[var(--royal)] text-white shadow-md"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  {type === "SALE" ? <Home className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
                  {type === "SALE" ? "Buy" : "Rent"}
                </button>
              ))}
            </div>

            {/* Search form */}
            <form
              onSubmit={handleSearch}
              className="flex flex-col sm:flex-row gap-2"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                <input
                  type="text"
                  placeholder="Search by title, location, type..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-[var(--radius)] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 focus:bg-white/15 transition-all text-sm"
                />
              </div>
              <div className="relative sm:w-44">
                <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full pl-10 pr-8 py-3 bg-white/10 border border-white/20 rounded-[var(--radius)] text-white focus:outline-none focus:border-white/50 transition-all appearance-none text-sm cursor-pointer"
                >
                  <option value="" className="text-gray-800">All Cities</option>
                  {CITIES.map((c) => (
                    <option key={c} value={c} className="text-gray-800">{c}</option>
                  ))}
                </select>
              </div>
              <Button type="submit" variant="primary" size="lg" className="shrink-0">
                <Search className="w-4 h-4" />
                Search
              </Button>
            </form>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap justify-center gap-8 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            {[
              { value: "2,500+", label: "Properties Listed" },
              { value: "1,800+", label: "Happy Clients" },
              { value: "15+", label: "Districts Covered" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/60 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 80L60 72C120 64 240 48 360 44C480 40 600 48 720 52C840 56 960 56 1080 52C1200 48 1320 40 1380 36L1440 32V80H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
