"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Users } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

export default function SuccessPage() {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col min-h-full flex-grow items-center justify-center bg-[#fafafa] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="max-w-md w-full bg-white p-8 sm:p-12 rounded-[2rem] shadow-elevation border border-border text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 20 }}
          className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm"
        >
          <CheckCircle2 className="w-10 h-10 text-emerald-500" />
        </motion.div>

        <h1 className="text-3xl font-extrabold tracking-tight text-foreground mb-4">
          {t.success.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base mb-8 leading-relaxed">
          {t.success.subtitle} {t.success.message}
        </p>

        <div className="space-y-4">
          <Link href="/register" className="block">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-xl text-sm font-semibold shadow-sm hover:opacity-90 transition-all"
            >
              {t.success.registerAnother}
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
