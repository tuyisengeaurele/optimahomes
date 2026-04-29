"use client";

import { motion } from "framer-motion";
import { Shield, Search, HeadphonesIcon, Award, TrendingUp, Key } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Listings",
    description: "Every property is thoroughly verified by our team to ensure authenticity and accuracy.",
  },
  {
    icon: Search,
    title: "Smart Search",
    description: "Powerful filters to find exactly what you need — by location, price, size, and more.",
  },
  {
    icon: HeadphonesIcon,
    title: "Expert Support",
    description: "Our dedicated agents are available 7 days a week to guide you through every step.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "We only list properties that meet our strict quality and luxury standards.",
  },
  {
    icon: TrendingUp,
    title: "Market Insights",
    description: "Access real-time market data and expert analysis to make informed decisions.",
  },
  {
    icon: Key,
    title: "Seamless Process",
    description: "From search to keys in hand — we streamline the entire buying and renting process.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-[var(--surface)]">
      <div className="container-custom">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">✦ Why OptimaHomes</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--navy)] mt-2">
            The Smarter Way to Find Property
          </h2>
          <p className="text-[var(--gray-500)] mt-3 max-w-xl mx-auto">
            We combine cutting-edge technology with deep local expertise to deliver
            an unmatched real estate experience in Rwanda.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className="bg-white rounded-[var(--radius-xl)] p-7 border border-[var(--border)] hover:border-[var(--royal)]/30 hover:shadow-[var(--shadow-md)] transition-all duration-300 group"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-2xl bg-[var(--sky)] flex items-center justify-center mb-5 group-hover:bg-[var(--royal)] transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-[var(--royal)] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-[var(--navy)] text-lg mb-2">{feature.title}</h3>
              <p className="text-[var(--gray-500)] text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
