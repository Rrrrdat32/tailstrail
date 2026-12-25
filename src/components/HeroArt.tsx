"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";
import { CarIcon, HomeIcon, PawIcon, TrailIcon } from "./Icons";

const paws = [
  { left: "44%", top: "86%", rotate: -12, delay: 1.0 },
  { left: "55%", top: "78%", rotate: 14, delay: 1.15 },
  { left: "47%", top: "70%", rotate: -10, delay: 1.3 },
  { left: "57%", top: "62%", rotate: 16, delay: 1.45 },
];

export default function HeroArt({ pick }: { pick: Product }) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-gradient-to-b from-[#1B6326] via-forest to-forest-pine shadow-lift"
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="absolute right-[16%] top-[12%] h-20 w-20 rounded-full bg-trail shadow-[0_0_60px_rgba(255,85,0,0.55)]"
        />
        <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
          <motion.path
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            d="M0 320 L80 240 L130 282 L210 180 L272 252 L320 214 L400 290 L400 500 L0 500 Z"
            fill="#0B3612"
          />
          <motion.path
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            d="M210 180 L238 214 L224 220 L210 204 L196 224 L184 214 Z"
            fill="#FF5500"
          />
          <motion.path
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
            d="M0 400 L100 330 L170 368 L262 298 L340 352 L400 322 L400 500 L0 500 Z"
            fill="#114B1A"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.6, duration: 1.4, ease: "easeInOut" }}
            d="M200 500 C 160 455, 260 430, 220 392 S 150 340, 212 300"
            fill="none"
            stroke="#FAF9F6"
            strokeOpacity="0.45"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
        {paws.map((p, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: p.delay, duration: 0.3 }}
            className="absolute text-trail"
            style={{ left: p.left, top: p.top, rotate: p.rotate }}
          >
            <PawIcon className="h-5 w-5" />
          </motion.span>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute left-4 top-6 rounded-2xl bg-white/95 p-3 shadow-lift sm:left-6"
      >
        <p className="px-1 text-[11px] font-extrabold uppercase tracking-wider text-trail">Picked for</p>
        <ul className="mt-2 flex gap-1.5">
          {[
            { label: "Trails", Icon: TrailIcon },
            { label: "Car rides", Icon: CarIcon },
            { label: "Home", Icon: HomeIcon },
          ].map(({ label, Icon }) => (
            <li key={label} className="flex items-center gap-1 rounded-full bg-forest-soft px-2.5 py-1 text-xs font-bold text-forest">
              <Icon className="h-3.5 w-3.5" />
              {label}
            </li>
          ))}
        </ul>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          y: { delay: 1.5, duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:w-72"
      >
        <Link
          href={"/products/" + pick.slug}
          className="block rounded-2xl bg-white p-4 shadow-lift ring-1 ring-forest/5 transition-transform hover:-translate-y-0.5"
        >
          <span className="inline-flex rounded-full bg-trail px-2.5 py-0.5 text-[11px] font-bold text-white">
            {pick.badge ?? "Trail Pick"}
          </span>
          <span className="mt-2 block font-display text-base font-extrabold leading-snug text-forest">{pick.title}</span>
          <span className="mt-1 block text-xs text-ink-soft">{pick.priceTier} &middot; See why we like it &rarr;</span>
        </Link>
      </motion.div>
    </div>
  );
}
