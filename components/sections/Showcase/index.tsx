"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ShowcaseSectionData } from "../../types";

function Counter({ value, active }: { value: string; active: boolean }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 1400, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCurrent(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, target]);

  return <>{match ? `${current}${suffix}` : value}</>;
}

export default function Showcase({ data }: { data: ShowcaseSectionData }) {
  const viewRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [countOn, setCountOn] = useState(false);
  const count = data.brands.length;
  const [index, setIndex] = useState(count);
  const [instant, setInstant] = useState(false);
  const [width, setWidth] = useState(0);
  const loop = [...data.brands, ...data.brands, ...data.brands];
  const card = width < 640 ? width / 2 : width / 5;

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setCountOn(true);
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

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
    }, 2800);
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

  const shift = (step: number) => {
    setInstant(false);
    setIndex((value) => {
      const next = value + step;
      if (next < count) return count * 2 - 1;
      if (next > count * 2) return count * 2;
      return next;
    });
  };

  return (
    <section id={data.id} className="relative overflow-hidden bg-[#0b4fd4] pb-16 pt-14 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em]">
            <span className="h-[3px] w-8 bg-[#f5c518]" />
            {data.eyebrow}
          </p>
          <h2 className="mt-3 text-4xl font-extrabold leading-[1.05] sm:text-5xl">
            {data.title}
            <span className="block">
              <span className="text-[#f5c518]">{data.title_line}</span> {data.title_accent}
            </span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-white/90">{data.description}</p>
          <motion.a href={data.button_href} whileHover={{ x: 4 }} className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#f5c518] px-5 py-3 text-sm font-extrabold text-[#102044]">
            {data.button_text}
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <div className="h-[260px] -skew-x-6 overflow-hidden rounded-[42px] border-[6px] border-white shadow-lg sm:h-[330px]">
            <img src={data.image} alt={data.image_alt} className="h-full w-full skew-x-6 scale-110 object-cover" />
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-8 flex max-w-6xl items-center gap-3 px-4">
        <div ref={viewRef} className="h-14 flex-1 overflow-hidden">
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
            {loop.map((brand, i) => (
              <div key={`${brand.name}-${i}`} className="shrink-0 px-1.5" style={{ width: card || "25%" }}>
                <div className="flex h-14 items-center justify-center rounded-xl bg-white px-3">
                  <img src={brand.image} alt={brand.name} className="h-8 w-auto max-w-[110px] object-contain" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => shift(-1)} aria-label={data.prev_label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => shift(1)} aria-label={data.next_label} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div ref={statsRef} className="relative z-10 mx-4 mt-6 grid max-w-4xl grid-cols-3 gap-2 rounded-2xl bg-white px-3 py-4 text-[#102044] sm:mx-auto sm:px-6">
        {data.stats.map((stat, i) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className={`flex flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-3 sm:text-left ${i > 0 ? "border-l border-slate-200" : ""}`}>
            <img src={stat.image} alt="" className="h-8 w-8 shrink-0 object-contain sm:h-12 sm:w-12" />
            <div>
              <p className="text-base font-extrabold leading-none sm:text-2xl"><Counter value={stat.value} active={countOn} /></p>
              <p className="mt-1 text-[10px] leading-tight text-slate-500 sm:text-sm">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-10 rounded-t-[40px] bg-white" />
    </section>
  );
}
