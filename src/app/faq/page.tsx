"use client";

import type { Metadata } from "next";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    category: "Buying",
    items: [
      {
        q: "How do I start buying a property on OptimaHomes?",
        a: "Browse our listings on the Buy page, filter by your preferences, and contact the agent directly via WhatsApp or our inquiry form. Our team will guide you through the entire process.",
      },
      {
        q: "Are all listings verified?",
        a: "Yes. Every property on OptimaHomes is verified by our team before going live. We confirm ownership documents, property condition, and accurate pricing.",
      },
      {
        q: "Can foreigners buy property in Rwanda?",
        a: "Foreigners can lease land in Rwanda for up to 99 years but cannot own land outright. Our agents can guide you through the legal framework and available options.",
      },
    ],
  },
  {
    category: "Renting",
    items: [
      {
        q: "What is typically required to rent a property?",
        a: "Most landlords require a copy of your ID/passport, proof of income, and 1–3 months deposit depending on the property.",
      },
      {
        q: "Can I negotiate rent prices?",
        a: "Yes, many landlords are open to negotiation especially for long-term leases. Our agents can help facilitate discussions.",
      },
    ],
  },
  {
    category: "Platform",
    items: [
      {
        q: "Is OptimaHomes free to use?",
        a: "Browsing properties is completely free. We earn a commission from successful transactions — there are no hidden fees for buyers or renters.",
      },
      {
        q: "How do I save properties to view later?",
        a: "Create a free account and use the heart icon on any listing to save it to your dashboard. You can access saved properties anytime.",
      },
      {
        q: "How can I list my property on OptimaHomes?",
        a: "Contact us directly via WhatsApp or the Contact page. Our team will schedule a property visit and handle the listing professionally.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--border)] last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4 group"
      >
        <span className="font-medium text-[var(--navy)] group-hover:text-[var(--royal)] transition-colors">
          {question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-[var(--gray-400)] shrink-0 transition-transform duration-200 ${open ? "rotate-180 text-[var(--royal)]" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-sm text-[var(--gray-600)] leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <section className="gradient-primary text-white py-16">
        <div className="container-custom text-center">
          <h1 className="text-4xl font-bold mb-3">Frequently Asked Questions</h1>
          <p className="text-white/70 max-w-xl mx-auto">
            Everything you need to know about buying, renting, and using OptimaHomes.
          </p>
        </div>
      </section>

      <div className="container-custom py-16 max-w-3xl mx-auto">
        {faqs.map((category) => (
          <div key={category.category} className="mb-8">
            <h2 className="text-lg font-bold text-[var(--royal)] uppercase tracking-wide mb-3">
              {category.category}
            </h2>
            <div className="bg-white rounded-[var(--radius-xl)] border border-[var(--border)] px-6">
              {category.items.map((item) => (
                <FAQItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        ))}

        <div className="mt-10 bg-[var(--sky)] rounded-[var(--radius-xl)] p-6 text-center">
          <p className="font-semibold text-[var(--navy)] mb-2">Still have questions?</p>
          <p className="text-sm text-[var(--gray-500)] mb-4">Our team is happy to help you.</p>
          <a href="/contact" className="btn-primary">Contact Us</a>
        </div>
      </div>
    </div>
  );
}
