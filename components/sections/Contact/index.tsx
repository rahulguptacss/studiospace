"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, LayoutGrid, Mail, Pencil, Phone, User } from "lucide-react";
import type { ContactSectionData } from "../../types";

const field = "flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-[#102044] outline-none focus-within:border-[#f5c518]";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [sent, setSent] = useState(false);
  const [service, setService] = useState("");
  const [open, setOpen] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section id={data.id} className="bg-[#f7f8fb] py-14 sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="flex items-center gap-3 text-xs font-extrabold tracking-[0.16em] text-[#102044]">
            {data.eyebrow}
            <span className="h-[3px] w-10 bg-[#f5c518]" />
          </p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#0b1b3a] sm:text-4xl">
            {data.title}
            <span className="mt-1 block text-[#f5b400]">{data.title_accent}</span>
          </h2>

          {sent ? (
            <div className="mt-6">
              <p className="text-lg font-extrabold">{data.success_title}</p>
              <p className="mt-1 text-sm text-slate-600">{data.success_message}</p>
            </div>
          ) : (
            <motion.form onSubmit={onSubmit} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="mt-6">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className={field}>
                  <User className="h-4 w-4 text-slate-400" />
                  <input required placeholder={data.name_placeholder} className="w-full bg-transparent outline-none" />
                </label>
                <label className={field}>
                  <Mail className="h-4 w-4 text-slate-400" />
                  <input required type="email" placeholder={data.email_placeholder} className="w-full bg-transparent outline-none" />
                </label>
                <label className={field}>
                  <Phone className="h-4 w-4 text-slate-400" />
                  <input required inputMode="numeric" placeholder={data.phone_placeholder} onChange={(e) => { e.target.value = e.target.value.replace(/\D/g, ""); }} className="w-full bg-transparent outline-none" />
                </label>
                <div className="relative">
                  <button type="button" onClick={() => setOpen((v) => !v)} className={`${field} text-left ${open ? "border-[#f5c518]" : ""}`}>
                    <LayoutGrid className="h-4 w-4 text-slate-400" />
                    <span className={`flex-1 ${service ? "text-[#102044]" : "text-slate-400"}`}>{service || data.service_placeholder}</span>
                    <ChevronDown className={`h-4 w-4 text-slate-400 transition ${open ? "rotate-180" : ""}`} />
                  </button>
                  <input required value={service} readOnly className="sr-only" tabIndex={-1} />
                  {open && (
                    <ul className="absolute z-20 mt-1 w-full overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg">
                      {data.services.map((item) => (
                        <li key={item}>
                          <button
                            type="button"
                            onClick={() => { setService(item); setOpen(false); }}
                            className={`w-full px-3 py-2 text-left text-sm hover:bg-[#fff7dc] ${service === item ? "font-bold text-[#102044]" : "text-slate-600"}`}
                          >
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <label className={`${field} sm:col-span-2`}>
                  <Pencil className="h-4 w-4 text-slate-400" />
                  <input required placeholder={data.message_placeholder} className="w-full bg-transparent outline-none" />
                </label>
              </div>
              <motion.button type="submit" whileHover={{ x: 4 }} whileTap={{ scale: 0.98 }} className="mt-4 inline-flex items-center gap-3 rounded-lg bg-[#f5c518] px-5 py-3 text-sm font-extrabold text-[#102044]">
                {data.submit_button}
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.form>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <span className="absolute -right-2 -top-2 hidden h-16 w-16 rounded-tr-3xl border-r-4 border-t-4 border-[#f5c518] sm:block" />
          <span className="absolute -bottom-2 -left-2 hidden h-16 w-16 rounded-bl-3xl border-b-4 border-l-4 border-[#f5c518] sm:block" />
          <img src={data.image} alt={data.image_alt} className="h-[340px] w-full rounded-3xl object-cover sm:h-[420px]" />
        </motion.div>
      </div>
    </section>
  );
}
