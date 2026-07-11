"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { ArrowRight, BookOpen, Layout, Zap, Shield } from "lucide-react";

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-full flex-grow">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Subtle abstract background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[1200px] pointer-events-none -z-10">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
          <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[60%] bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1.5 px-3 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold mb-6 tracking-wide uppercase">
              {t.landing.badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-primary mb-6 leading-[1.1]">
              {t.landing.title}{" "}
              <span className="gradient-text">{t.landing.titleHighlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              {t.landing.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-xl text-sm font-semibold shadow-elevation transition-all hover:shadow-float"
                >
                  {t.landing.registerBtn}
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold tracking-tight mb-4">{t.landing.benefitsTitle}</h2>
            <p className="text-muted-foreground text-lg">{t.landing.benefitsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={<BookOpen className="w-6 h-6 text-indigo-500" />}
              title={t.landing.benefit1Title}
              desc={t.landing.benefit1Desc}
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-amber-500" />}
              title={t.landing.benefit2Title}
              desc={t.landing.benefit2Desc}
              delay={0.2}
            />
            <FeatureCard 
              icon={<Layout className="w-6 h-6 text-emerald-500" />}
              title={t.landing.benefit3Title}
              desc={t.landing.benefit3Desc}
              delay={0.3}
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-rose-500" />}
              title={t.landing.benefit4Title}
              desc={t.landing.benefit4Desc}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight mb-4">{t.landing.ctaTitle}</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            {t.landing.ctaSubtitle}
          </p>
          <Link href="/register">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3.5 rounded-xl text-sm font-semibold shadow-elevation"
            >
              {t.landing.ctaBtn}
            </motion.button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 border-t border-border text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {t.landing.footerText}. {t.landing.footerRights}</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="p-6 rounded-2xl bg-secondary/50 border border-border/50 hover:bg-white hover:shadow-soft transition-all duration-300 group"
    >
      <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-border/50 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
    </motion.div>
  );
}
