"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { FooterData } from "../../types";

function SocialIcon({ name }: { name: string }) {
  const common = "h-4 w-4 fill-current";
  if (name === "Twitter") {
    return <svg viewBox="0 0 24 24" className={common} aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>;
  }
  if (name === "Instagram") {
    return <svg viewBox="0 0 24 24" className={common} aria-hidden><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>;
  }
  if (name === "YouTube") {
    return <svg viewBox="0 0 24 24" className={common} aria-hidden><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>;
  }
  return <svg viewBox="0 0 24 24" className={common} aria-hidden><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>;
}

function ContactIcon({ name }: { name: string }) {
  if (name === "phone") return <Phone className="h-4 w-4" />;
  if (name === "mail") return <Mail className="h-4 w-4" />;
  return <MapPin className="h-4 w-4" />;
}

export default function Footer({ data }: { data: FooterData }) {
  const go = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 108, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#071a3d] text-white">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 pb-8 pt-10 lg:grid-cols-[280px_240px_1fr] lg:gap-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:pt-6">
          <button type="button" onClick={() => go("#home")}>
            <img src={data.logo} alt={data.logo_text} className="-ml-5 h-24 w-auto" />
          </button>
          <div className="mt-5 flex items-center gap-5">
            {data.socials.map((social) => (
              <motion.a key={social.name} href={social.href} aria-label={social.name} target="_blank" rel="noopener noreferrer" whileHover={{ y: -3, scale: 1.08 }} className="flex h-9 w-9 items-center justify-center rounded-full border border-white/80 text-white hover:border-[#f5c518] hover:text-[#f5c518]">
                <SocialIcon name={social.name} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }} className="lg:pl-8">
          <h3 className="text-base font-extrabold tracking-wide">{data.links_title}</h3>
          <ul className="mt-3 space-y-1.5">
            {data.links.map((link) => (
              <li key={link.name}>
                <button type="button" onClick={() => go(link.href)} className="text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:text-[#f5c518]">
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.14 }} className="lg:pl-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-[1.7rem] font-extrabold leading-none tracking-wide">{data.contact_title}</h3>
              <span className="mt-2 block h-1 w-12 rounded-sm bg-[#f5c518]" />
            </div>
            <motion.button type="button" onClick={() => go(data.contact_href)} whileHover={{ x: 3, y: -3 }} aria-label={data.contact_title} className="mt-1 text-white">
              <ArrowUpRight className="h-8 w-8" strokeWidth={1.75} />
            </motion.button>
          </div>
          <ul className="mt-5 space-y-3.5">
            {data.contacts.map((item) => (
              <li key={item.title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#f5c518] text-[#102044]">
                  <ContactIcon name={item.icon} />
                </span>
                <div>
                  <p className="text-[15px] font-extrabold leading-5">{item.title}</p>
                  {item.lines.map((line) =>
                    item.href ? (
                      <a key={line} href={item.href} className="block text-sm leading-5 text-white/90 hover:text-[#f5c518]">{line}</a>
                    ) : (
                      <p key={line} className="text-sm leading-5 text-white/90">{line}</p>
                    )
                  )}
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
      <p className="mx-auto max-w-6xl border-t border-white/40 px-4 py-4 text-center text-sm text-white/80">
        {data.copyright}{" "}
        <a href={data.powered_by.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:text-[#f5c518]">
          {data.powered_by.name}
        </a>
      </p>
    </footer>
  );
}
