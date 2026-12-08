"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CaseStudiesSectionData } from "../../types";

export default function CaseStudies({ data }: { data: CaseStudiesSectionData }) {
  const viewRef = useRef<HTMLDivElement>(null);
  const count = data.items.length;
  const [index, setIndex] = useState(count);
  const [instant, setInstant] = useState(false);
  const [width, setWidth] = useState(0);
  const loop = [...data.items, ...data.items, ...data.items];
  const card = width < 1024 ? width : width * 0.64;

  useEffect(() => {
    const measure = () => {
      const node = viewRef.current;
      if (!node) return;
      const styles = getComputedStyle(node);
      const inner = node.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      setWidth(inner);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setInstant(false);
      setIndex((value) => (value >= count * 2 ? value : value + 1));
    }, 3800);
    return () => window.clearInterval(timer);
  }, [count]);

  useEffect(() => {
    if (index < count * 2) return;
    const timer = window.setTimeout(() => {
      setInstant(true);
      setIndex(count);
    }, 760);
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

  const offset = width < 640 ? -index * card : (width - card) / 2 - index * card;

  return (
    <section id={data.id} className="overflow-hidden bg-[#f7f8fb] py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between gap-4">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] text-[#1d4ed8]">
              <span className="h-[3px] w-8 bg-[#1d4ed8]" />
              {data.eyebrow}
            </p>
            <h2 className="mt-2 text-4xl font-extrabold text-[#0b1b3a] sm:text-5xl">
              {data.title} <span className="text-[#1d4ed8]">{data.title_accent}</span>
            </h2>
          </motion.div>
          <div className="flex gap-2">
            <motion.button type="button" onClick={() => go(-1)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} aria-label={data.prev_label} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
              <ChevronLeft className="h-5 w-5" />
            </motion.button>
            <motion.button type="button" onClick={() => go(1)} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} aria-label={data.next_label} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
              <ChevronRight className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      <div ref={viewRef} className="mx-auto mt-8 h-[340px] max-w-6xl overflow-hidden px-4 sm:h-[480px]">
        <div
          className="flex h-full items-center"
          onTransitionEnd={(event) => {
            if (event.target !== event.currentTarget || index < count * 2) return;
            setInstant(true);
            setIndex(count);
          }}
          style={{
            transform: `translateX(${offset}px)`,
            transition: instant ? "none" : "transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {loop.map((item, i) => {
            const active = i === index;
            return (
              <div key={`${item.image}-${i}`} className={`shrink-0 ${width < 1024 ? "" : "px-2"}`} style={{ width: card || "100%" }}>
                <img
                  src={item.image}
                  alt={item.alt}
                  className={`w-full rounded-2xl object-cover transition-[height] duration-700 ${active ? "h-[340px] sm:h-[480px]" : "h-[250px] sm:h-[360px]"}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
