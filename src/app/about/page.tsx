import type { Metadata } from "next";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Award, Users, TrendingUp } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about OptimaHomes — Rwanda's trusted real estate partner.",
};

const team = [
  { name: "Eric Mugisha", role: "CEO & Founder", initials: "EM" },
  { name: "Claire Uwimana", role: "Head of Sales", initials: "CU" },
  { name: "Patrick Nkusi", role: "Lead Agent", initials: "PN" },
  { name: "Diane Ingabire", role: "Operations Manager", initials: "DI" },
];

const values = [
  { icon: Shield, title: "Integrity", description: "We operate with complete transparency in every transaction." },
  { icon: Award, title: "Excellence", description: "We deliver premium service that exceeds client expectations." },
  { icon: Users, title: "Client First", description: "Your needs drive every decision we make." },
  { icon: TrendingUp, title: "Innovation", description: "We use technology to simplify real estate in Rwanda." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="gradient-primary text-white py-20">
        <div className="container-custom text-center">
          <span className="section-label" style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
            Our Story
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mt-4 mb-5">
            Building Rwanda&apos;s Premier<br />Real Estate Platform
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Founded in Kigali, OptimaHomes was created to bring transparency, trust,
            and elegance to Rwanda&apos;s real estate market.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-label">Our Mission</span>
            <h2 className="text-3xl font-bold text-[var(--navy)] mt-3 mb-5">
              Making Premium Property Accessible to Every Rwandan
            </h2>
            <p className="text-[var(--gray-500)] leading-relaxed mb-4">
              We believe every Rwandan deserves access to quality housing. That&apos;s why we built
              OptimaHomes — to connect buyers, renters, and sellers through a trusted platform that
              simplifies every step of the real estate journey.
            </p>
            <p className="text-[var(--gray-500)] leading-relaxed">
              From our headquarters in Kigali, we serve clients across all provinces with a team
              of experienced agents, market analysts, and technology professionals dedicated to
              your success.
            </p>
          </div>
          <div className="relative h-72 md:h-96 rounded-[var(--radius-2xl)] overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
              alt="Kigali real estate"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[var(--surface)]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Values</span>
            <h2 className="text-3xl font-bold text-[var(--navy)] mt-3">What Drives Us</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-[var(--radius-xl)] p-6 border border-[var(--border)] text-center">
                <div className="w-12 h-12 bg-[var(--sky)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-[var(--royal)]" />
                </div>
                <h3 className="font-bold text-[var(--navy)] mb-2">{v.title}</h3>
                <p className="text-sm text-[var(--gray-500)]">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Team</span>
            <h2 className="text-3xl font-bold text-[var(--navy)] mt-3">Meet the Experts</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="card-elevated p-6 text-center group">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--royal)] to-[var(--navy)] flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform">
                  {member.initials}
                </div>
                <h3 className="font-bold text-[var(--navy)]">{member.name}</h3>
                <p className="text-sm text-[var(--gray-500)] mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
