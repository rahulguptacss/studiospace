"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Box, ChevronLeft, ChevronRight, Megaphone, Monitor, Play, Store } from "lucide-react";
import type { ServicesSectionData } from "../../types";

function ServiceIcon({ name }: { name: string }) {
  const common = "h-5 w-5";
  if (name === "monitor") return <Monitor className={common} />;
  if (name === "megaphone") return <Megaphone className={common} />;
  if (name === "box") return <Box className={common} />;
  if (name === "play") return <Play className={common} />;
  return <Store className={common} />;
}

export default function Services({ data }: { data: ServicesSectionData }) {
  const viewRef = useRef<HTMLDivElement>(null);
  const count = data.items.length;
  const [index, setIndex] = useState(count);
  const [instant, setInstant] = useState(false);
  const [width, setWidth] = useState(0);
  const loop = [...data.items, ...data.items, ...data.items];
  const perView = width < 640 ? 1 : width < 1024 ? 2 : 4;
  const card = width / perView;

  useEffect(() => {
    const measure = () => setWidth(viewRef.current?.clientWidth ?? 0);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInstant(false);
      setIndex((value) => (value >= count * 2 ? value : value + 1));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [count]);

  useEffect(() => {
    if (index < count * 2) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setIndex(count);
    }, 700);
    return () => window.clearTimeout(timer);
  }, [index, count]);

  const go = (step: number) => {
    setInstant(false);
    setIndex((value) => {
      const next = value + step;
      if (next < count) return count * 2 - 1;
      if (next > count * 2) return count * 2;
      return next;
    });
  };

  return (
    <section id={data.id} className="overflow-hidden bg-white py-14 sm:py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] text-[#1d4ed8]">
            <span className="h-[3px] w-8 bg-[#1d4ed8]" />
            {data.eyebrow}
          </p>
          <h2 className="mt-2 text-4xl font-extrabold leading-tight text-[#0b1b3a] sm:text-5xl">
            {data.title} <span className="text-[#1d4ed8]">{data.title_accent}</span>
          </h2>
        </div>
        <p className="max-w-md border-l-2 border-[#1d4ed8] pl-4 text-sm leading-6 text-slate-600">{data.description}</p>
        <div className="flex gap-2">
          <motion.button type="button" onClick={() => go(-1)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} aria-label={data.prev_label} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
            <ChevronLeft className="h-5 w-5" />
          </motion.button>
          <motion.button type="button" onClick={() => go(1)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} aria-label={data.next_label} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
            <ChevronRight className="h-5 w-5" />
          </motion.button>
        </div>
      </div>

      <div ref={viewRef} className="mx-auto mt-8 h-[360px] max-w-6xl overflow-hidden">
        <div
          className="flex h-full"
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget || index < count * 2) return;
            setInstant(true);
            setIndex(count);
          }}
          style={{
            transform: `translateX(-${index * card}px)`,
            transition: instant ? "none" : "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {loop.map((item, i) => (
            <motion.article key={`${item.title}-${i}`} whileHover={{ y: -6 }} className="group h-full shrink-0 px-2" style={{ width: card || "22%" }}>
              <div className="relative h-full overflow-hidden rounded-2xl">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a3d] via-[#071a3d]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-white/70 text-white transition-colors duration-300 group-hover:border-[#f5c518] group-hover:bg-[#f5c518] group-hover:text-[#0b1b3a]">
                    <ServiceIcon name={item.icon} />
                  </span>
                  <h3 className="text-lg font-extrabold leading-6">{item.title}</h3>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
