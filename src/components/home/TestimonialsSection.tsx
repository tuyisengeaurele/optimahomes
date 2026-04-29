"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amina Uwase",
    role: "Property Buyer, Kigali",
    avatar: "AU",
    rating: 5,
    text: "OptimaHomes made finding my dream villa so effortless. The team was professional, responsive, and truly understood what I was looking for.",
  },
  {
    name: "Jean-Pierre Nkurunziza",
    role: "Real Estate Investor",
    avatar: "JN",
    rating: 5,
    text: "I've invested in 3 properties through OptimaHomes. Their market insights and verified listings are unmatched in Rwanda.",
  },
  {
    name: "Grace Mukamana",
    role: "Tenant, Nyarutarama",
    avatar: "GM",
    rating: 5,
    text: "Finding a quality apartment in Kigali used to be stressful. With OptimaHomes, I found exactly what I needed in just two days!",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container-custom">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">✦ Client Stories</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mt-2">
            What Our Clients Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="relative bg-[var(--surface)] rounded-[var(--radius-xl)] p-7 border border-[var(--border)]"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Quote className="absolute top-5 right-5 w-8 h-8 text-[var(--royal)]/15" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-[var(--gray-600)] text-sm leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--royal)] to-[var(--navy)] flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-[var(--navy)] text-sm">{t.name}</p>
                  <p className="text-xs text-[var(--gray-500)]">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
