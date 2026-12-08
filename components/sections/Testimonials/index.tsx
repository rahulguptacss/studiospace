"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import type { TestimonialsSectionData } from "../../types";

export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const [perView, setPerView] = useState(2);
  const count = data.items.length;

  useEffect(() => {
    const onResize = () => setPerView(window.innerWidth < 640 ? 1 : 2);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInstant(false);
      setIndex((value) => (value >= count ? value : value + 1));
    }, 4200);
    return () => window.clearInterval(timer);
  }, [count]);

  const loop = [...data.items, ...data.items];

  return (
    <section id={data.id} className="bg-white">
      <div className="grid w-full lg:grid-cols-2">
        <div className="relative overflow-hidden bg-[#071a3d] px-5 py-12 text-white sm:px-8">
          <div className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,_rgba(255,255,255,0.16)_1px,_transparent_1px)] bg-[length:8px_8px] opacity-60" />
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="flex items-center gap-3 text-base font-extrabold tracking-[0.18em]">
              <span className="h-[3px] w-8 bg-[#f5c518]" />
              {data.eyebrow}
            </p>
            <h2 className="mt-2 text-5xl font-extrabold sm:text-6xl">
              {data.title}
              <span className="text-[#f5c518]">{data.title_accent}</span>
            </h2>
          </motion.div>
          <div className="mt-8 overflow-hidden">
            <div
              className="flex"
              onTransitionEnd={() => {
                if (index < count) return;
                setInstant(true);
                setIndex(0);
              }}
              style={{
                width: `${(loop.length / perView) * 100}%`,
                transform: `translateX(-${index * (100 / loop.length)}%)`,
                transition: instant ? "none" : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {loop.map((item, i) => (
                <article key={`${item.name}-${i}`} className="px-2" style={{ width: `${100 / loop.length}%` }}>
                  <div className="h-full rounded-2xl border border-white/25 bg-[#071a3d] px-5 pb-6 pt-7 text-center">
                    <div className="relative mx-auto h-20 w-20">
                      <img src={item.image} alt={item.name} className="h-20 w-20 rounded-full object-cover ring-2 ring-white/80" />
                      <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#f5c518] text-[#102044]">
                        <Quote className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-white/90">“{item.quote}”</p>
                    <span className="mx-auto mt-4 block h-[3px] w-10 bg-[#f5c518]" />
                    <p className="mt-3 text-lg font-extrabold">{item.name}</p>
                    <p className="text-sm text-white/70">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <motion.img
          src={data.image}
          alt={data.image_alt}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="h-72 w-full object-cover sm:h-full sm:min-h-[460px]"
        />
      </div>
    </section>
  );
}
