"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, CalendarHeart } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Lookbook", href: "#lookbook" },
  { label: "Virtual Studio", href: "#virtual-studio" },
  { label: "Services", href: "#services" },
];

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-nav py-3 shadow-[0_8px_30px_rgba(74,66,64,0.06)]"
          : "bg-[#FAF7F5]/60 backdrop-blur-md py-4 border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Minimalist Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#F4E1E0] text-[#4A4240] transition-transform duration-300 group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-[#C28A96]" strokeWidth={1.75} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg font-semibold tracking-tight text-[#4A4240] sm:text-xl">
              Velvet &amp; Blush
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#8C7A7B]">
              Nail Atelier
            </span>
          </div>
        </a>

        {/* Desktop Center Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium text-[#4A4240]/85 transition-colors duration-200 hover:text-[#C28A96] after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:rounded-full after:bg-[#D8A7B1] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenBooking}
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#E5BFC6] px-5 py-2.5 text-sm font-medium text-white soft-shadow-button transition-all duration-300 hover:from-[#C9939F] hover:to-[#D8A7B1] sm:inline-flex cursor-pointer"
          >
            <CalendarHeart className="h-4 w-4" strokeWidth={1.75} />
            <span>Book Appointment</span>
          </motion.button>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F4E1E0]/70 text-[#4A4240] transition-colors hover:bg-[#F4E1E0] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#D8A7B1]/20 bg-[#FAF7F5]/95 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col gap-2 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#4A4240] transition-colors hover:bg-[#F4E1E0]/60"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D8A7B1] to-[#E5BFC6] px-5 py-3 text-sm font-medium text-white soft-shadow-button"
              >
                <CalendarHeart className="h-4 w-4" />
                <span>Book Appointment</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
