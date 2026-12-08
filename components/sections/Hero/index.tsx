"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero({ data }: { data: HeroSectionData }) {
  return (
    <section id={data.id} className="relative overflow-hidden bg-[#0a3fad]">
      <motion.img
        src={data.image}
        alt={data.image_alt}
        initial={{ scale: 1.08, opacity: 0.6 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="block h-[420px] w-full object-cover object-right sm:h-[520px] lg:h-[560px]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a4fd4] via-[#0a4fd4]/88 to-transparent lg:via-[#0a4fd4]/55" />
      <div className="absolute inset-0 flex items-center">
        <div className="w-full max-w-xl px-6 text-white drop-shadow-[0_2px_8px_rgba(0,30,90,0.35)] sm:px-10 lg:ml-[4%] lg:max-w-2xl lg:px-0">
          <motion.p {...fade(0.15)} className="flex items-center gap-2 text-[11px] font-extrabold tracking-[0.16em] sm:text-xs">
            <span className="text-[#7eb6ff]">//</span>
            {data.eyebrow}
          </motion.p>
          <motion.h1 {...fade(0.28)} className="mt-3 whitespace-nowrap text-[1.65rem] font-extrabold leading-none sm:text-4xl lg:text-5xl">
            {data.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-2 inline-block max-w-full"
          >
            <span className="absolute inset-0 -skew-x-12 bg-[#1d4ed8]" />
            <span className="relative block whitespace-nowrap px-4 py-1.5 text-[1.65rem] font-extrabold leading-none sm:text-4xl lg:text-5xl">{data.title_accent}</span>
          </motion.p>
          <motion.p {...fade(0.52)} className="mt-5 max-w-md text-sm leading-6 text-white/90">
            {data.description}
          </motion.p>
          <motion.a
            href={data.button_href}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.66 }}
            whileHover={{ x: 4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 text-sm font-extrabold text-[#1d4ed8]"
          >
            {data.button_text}
            <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }} className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
