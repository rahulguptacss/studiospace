"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { AboutSectionData } from "../../types";

export default function About({ data }: { data: AboutSectionData }) {
  return (
    <section id={data.id} className="relative overflow-hidden bg-white py-14 sm:py-16">
      <svg viewBox="0 0 240 120" className="pointer-events-none absolute bottom-0 left-0 h-28 w-56 text-slate-200" aria-hidden>
        <path fill="none" stroke="currentColor" strokeWidth="1.2" d="M8 110V48l28-16v78M36 32l40-18v96M76 14l36-8v104M112 6h48v104M160 20l40 10v80" />
      </svg>
      <div className="relative mx-auto grid max-w-6xl gap-y-5 px-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,5fr)_minmax(0,3fr)] lg:gap-x-8 lg:items-start">
        <span className="pointer-events-none absolute bottom-0 top-0 hidden w-px bg-slate-200 lg:block" style={{ left: "calc(2rem + (100% - 6rem) * 0.2)" }} aria-hidden />
        <span className="pointer-events-none absolute bottom-0 top-0 hidden w-px bg-slate-200 lg:block" style={{ left: "calc(4rem + (100% - 6rem) * 0.7)" }} aria-hidden />
        <motion.div initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:row-start-1 lg:pt-2">
          <p className="text-xs font-extrabold tracking-[0.16em] text-[#102044]">{data.eyebrow}</p>
          <span className="mt-2 block h-[3px] w-16 bg-[#1d4ed8]" />
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-[1.7rem] font-extrabold leading-[1.15] text-[#0b1b3a] sm:text-4xl lg:col-start-2 lg:row-start-1 lg:self-start lg:pl-2 lg:text-[2.55rem]">
          {data.title}
          <br />
          {data.title_line}
          <br />
          {data.title_rest} <span className="text-[#1d4ed8]">{data.title_accent}</span>
        </motion.h2>

        <motion.img
          src={data.image_small}
          alt={data.image_small_alt}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="h-52 w-full object-cover object-center sm:h-64 lg:col-start-1 lg:row-start-2 lg:mt-2 lg:h-[280px] lg:pr-2"
        />
        <motion.img
          src={data.image_large}
          alt={data.image_large_alt}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          whileHover={{ scale: 1.02 }}
          className="h-56 w-full object-cover object-center sm:h-72 lg:col-start-2 lg:row-start-2 lg:mt-2 lg:h-[280px] lg:px-2"
        />
        <motion.div initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 }} className="lg:col-start-3 lg:row-start-2 lg:pl-2 lg:pt-10">
          <p className="text-[15px] font-extrabold leading-6 text-[#0b1b3a]">{data.paragraphs[0]}</p>
          <span className="mt-4 block h-[3px] w-12 bg-[#1d4ed8]" />
          <p className="mt-4 text-sm leading-6 text-slate-500">{data.paragraphs[1]}</p>
          <motion.a href={data.button_href} whileHover={{ x: 4 }} className="group relative mt-6 inline-flex items-center">
            <span className="absolute inset-0 -skew-x-[18deg] bg-[#1d4ed8]" />
            <span className="absolute -right-2 top-0 h-full w-4 -skew-x-[18deg] bg-[#60a5fa]" />
            <span className="relative flex items-center gap-4 px-5 py-3 text-sm font-extrabold text-white">
              {data.button_text}
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/80">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
