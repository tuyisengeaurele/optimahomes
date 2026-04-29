"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, User, Heart, LogOut, Settings, LayoutDashboard, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/store/useStore";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface NavbarProps {
  user?: {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role?: string;
  } | null;
}

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setUserMenuOpen(false);
  }, [pathname, setMobileMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[var(--shadow)] border-b border-[var(--border)]"
            : "bg-transparent"
        )}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/optimahomeslogo.png"
                alt="OptimaHomes"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
              <span
                className={cn(
                  "font-bold text-xl hidden sm:block transition-colors duration-300",
                  scrolled ? "text-[var(--navy)]" : "text-white"
                )}
              >
                Optima<span className="text-[var(--royal)]">Homes</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "px-4 py-2 rounded-full text-[0.9375rem] font-medium transition-all duration-200",
                      isActive(link.href)
                        ? "text-[var(--royal)] bg-[var(--sky)]"
                        : scrolled
                        ? "text-[var(--gray-700)] hover:text-[var(--royal)] hover:bg-[var(--sky)]"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {user ? (
                <div className="relative hidden md:block">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-200",
                      scrolled ? "hover:bg-[var(--gray-100)]" : "hover:bg-white/10"
                    )}
                  >
                    {user.image ? (
                      <Image
                        src={user.image}
                        alt={user.name ?? "User"}
                        width={32}
                        height={32}
                        className="rounded-full object-cover ring-2 ring-[var(--royal)]/20"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-[var(--royal)] flex items-center justify-center text-white text-sm font-bold">
                        {user.name?.[0]?.toUpperCase() ?? "U"}
                      </div>
                    )}
                    <span
                      className={cn(
                        "text-sm font-medium max-w-24 truncate",
                        scrolled ? "text-[var(--foreground)]" : "text-white"
                      )}
                    >
                      {user.name?.split(" ")[0]}
                    </span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        scrolled ? "text-[var(--gray-500)]" : "text-white/70",
                        userMenuOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-52 bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-xl)] border border-[var(--border)] overflow-hidden"
                      >
                        <div className="px-4 py-3 border-b border-[var(--border)]">
                          <p className="text-sm font-semibold text-[var(--foreground)] truncate">{user.name}</p>
                          <p className="text-xs text-[var(--gray-500)] truncate">{user.email}</p>
                        </div>
                        <div className="py-1">
                          <DropdownItem href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
                          <DropdownItem href="/dashboard/saved" icon={<Heart className="w-4 h-4" />} label="Saved Properties" />
                          <DropdownItem href="/dashboard/settings" icon={<Settings className="w-4 h-4" />} label="Settings" />
                          {user.role === "ADMIN" && (
                            <DropdownItem href="/admin" icon={<Shield className="w-4 h-4" />} label="Admin Panel" />
                          )}
                        </div>
                        <div className="border-t border-[var(--border)] py-1">
                          <form action="/api/auth/signout" method="POST">
                            <button
                              type="submit"
                              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              Sign Out
                            </button>
                          </form>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-2">
                  <Link href="/login">
                    <Button
                      variant={scrolled ? "ghost" : "glass"}
                      size="md"
                      className={!scrolled ? "text-white" : ""}
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button variant="primary" size="md">
                      Get Started
                    </Button>
                  </Link>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className={cn(
                  "lg:hidden p-2 rounded-full transition-colors",
                  scrolled
                    ? "text-[var(--navy)] hover:bg-[var(--gray-100)]"
                    : "text-white hover:bg-white/10"
                )}
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 bg-[var(--navy)] flex flex-col pt-20 overflow-y-auto"
          >
            <nav className="container-custom flex-1 py-8">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center px-4 py-3.5 rounded-[var(--radius-lg)] text-lg font-medium transition-colors",
                        isActive(link.href)
                          ? "bg-[var(--royal)] text-white"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-8 border-t border-white/10 space-y-3">
                {user ? (
                  <>
                    <div className="flex items-center gap-3 px-4 py-3 bg-white/10 rounded-[var(--radius-lg)]">
                      {user.image ? (
                        <Image src={user.image} alt={user.name ?? ""} width={40} height={40} className="rounded-full" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-[var(--royal)] flex items-center justify-center text-white font-bold">
                          {user.name?.[0]?.toUpperCase() ?? "U"}
                        </div>
                      )}
                      <div>
                        <p className="text-white font-semibold">{user.name}</p>
                        <p className="text-white/60 text-sm">{user.email}</p>
                      </div>
                    </div>
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="glass" size="lg" className="w-full justify-start text-white">
                        <LayoutDashboard className="w-4 h-4" /> Dashboard
                      </Button>
                    </Link>
                    <form action="/api/auth/signout" method="POST">
                      <Button type="submit" variant="danger" size="lg" className="w-full">
                        <LogOut className="w-4 h-4" /> Sign Out
                      </Button>
                    </form>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="glass" size="lg" className="w-full text-white">
                        Sign In
                      </Button>
                    </Link>
                    <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="primary" size="lg" className="w-full">
                        Create Account
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function DropdownItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-2.5 text-sm text-[var(--gray-700)] hover:bg-[var(--sky)] hover:text-[var(--royal)] transition-colors"
    >
      <span className="text-[var(--gray-400)]">{icon}</span>
      {label}
    </Link>
  );
}
