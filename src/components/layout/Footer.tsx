import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Careers", href: "/about#careers" },
    { label: "Press", href: "/about#press" },
  ],
  services: [
    { label: "Buy Property", href: "/buy" },
    { label: "Rent Property", href: "/rent" },
    { label: "Property Management", href: "/services" },
    { label: "Investment Advisory", href: "/services#advisory" },
  ],
  support: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socials = [
  { icon: Facebook, href: "https://facebook.com/optimahomes", label: "Facebook" },
  { icon: Instagram, href: "https://instagram.com/optimahomes", label: "Instagram" },
  { icon: Twitter, href: "https://twitter.com/optimahomes", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/optimahomes", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--navy-dark)] text-white">
      {/* Top CTA strip */}
      <div className="border-b border-white/10 py-10">
        <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-1">Find Your Dream Home in Rwanda</h3>
            <p className="text-white/60">
              Browse thousands of premium properties across Kigali and beyond.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link href="/buy" className="btn-secondary">Browse Properties</Link>
            <Link href="/contact" className="btn-primary">Talk to an Agent</Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <Image
                src="/optimahomeslogo.png"
                alt="OptimaHomes"
                width={44}
                height={44}
                className="object-contain brightness-0 invert"
              />
              <span className="text-xl font-bold">
                Optima<span className="text-[var(--royal-light)]">Homes</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Rwanda's premier luxury real estate platform. We connect discerning buyers and
              renters with exceptional properties across the country.
            </p>

            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--royal-light)] shrink-0 mt-0.5" />
                <span>KG 541 St, Kacyiru, Kigali, Rwanda</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--royal-light)] shrink-0" />
                <a href="tel:+250780605880" className="hover:text-white transition-colors">
                  +250 780 605 880
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[var(--royal-light)] shrink-0" />
                <a href="mailto:info@optimahomes.rw" className="hover:text-white transition-colors">
                  info@optimahomes.rw
                </a>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[var(--royal)] flex items-center justify-center text-white/70 hover:text-white transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <FooterLinkGroup title="Company" links={footerLinks.company} />
          <FooterLinkGroup title="Services" links={footerLinks.services} />
          <FooterLinkGroup title="Support" links={footerLinks.support} />
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-6">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/40">
          <p>© {new Date().getFullYear()} OptimaHomes. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-white/70 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-semibold text-white mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link
              href={href}
              className="text-sm text-white/60 hover:text-[var(--royal-light)] transition-colors"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
