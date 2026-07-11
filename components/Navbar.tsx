"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

export default function Navbar() {
  const { t, toggleLocale, locale } = useLanguage();
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/register", label: t.nav.register },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-panel">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 rounded-lg overflow-hidden shadow-sm">
            <Image
              src="/logo.jpg"
              alt="DreamMore Logo"
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-primary hidden sm:block">
            DreamMore
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[14px] font-medium transition-colors ${
                isActive(link.href)
                  ? "text-primary"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleLocale}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[13px] font-medium text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span>{locale === "en" ? "Amharic" : "English"}</span>
          </button>
          
          <Link href="/register">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-[13px] font-medium shadow-sm transition-opacity hover:opacity-90 hidden sm:block"
            >
              {t.nav.register}
            </motion.button>
          </Link>
        </div>
      </div>
    </header>
  );
}
