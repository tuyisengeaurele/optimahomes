"use client";

import { motion } from "framer-motion";
import { Home, Users, MapPin, Star } from "lucide-react";

const stats = [
  { icon: Home, value: "2,500+", label: "Properties Listed", color: "#1A56E8" },
  { icon: Users, value: "1,800+", label: "Happy Clients", color: "#10B981" },
  { icon: MapPin, value: "15+", label: "Districts Covered", color: "#F59E0B" },
  { icon: Star, value: "98%", label: "Satisfaction Rate", color: "#EF4444" },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-[var(--navy)]">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: `${stat.color}20` }}
              >
                <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
              </div>
              <p className="text-4xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-white/60 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
