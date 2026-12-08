"use client";

import { motion } from "framer-motion";
import type { DirectorSectionData } from "../../types";

export default function Director({ data }: { data: DirectorSectionData }) {
  return (
    <section id={data.id} className="bg-[#071a3d] py-14 text-white sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
        <motion.img
          src={data.image}
          alt={data.image_alt}
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="h-[340px] w-full rounded-[28px] border-4 border-white/90 object-cover sm:h-[420px]"
        />
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="flex items-center gap-3 text-sm font-extrabold tracking-[0.16em]">
            <span className="h-[3px] w-8 bg-[#f5c518]" />
            {data.eyebrow}
          </p>
          <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">
            {data.title} <span className="text-[#f5c518]">{data.title_accent}</span>
          </h2>
          <div className="relative mt-5">
            <span className="absolute -left-1 -top-4 text-5xl font-extrabold leading-none text-[#f5c518]">“</span>
            <span className="absolute -bottom-6 right-0 text-5xl font-extrabold leading-none text-[#f5c518]">”</span>
            <p className="px-6 text-sm leading-7 text-white/90 sm:text-base">{data.quote}</p>
          </div>
          <span className="mt-8 block h-[3px] w-16 bg-[#f5c518]" />
          <p className="mt-4 text-xl font-extrabold">{data.name}</p>
          <p className="text-sm text-white/75">{data.role}</p>
        </motion.div>
      </div>
    </section>
  );
}
