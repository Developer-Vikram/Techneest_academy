import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Globe,
  Handshake,
  Home,
  TrendingUp,
} from "lucide-react";

import CountUp from "../../../Components/CountUp";
import { PARTNER_COMPANIES_CONTENT } from "../../../Data/content";

import patternDots from "../../../assets/pattern-2.svg";
import shapeSparkle from "../../../assets/shape-1.svg";
import maxifyLogo from "../../../assets/maxify-logo.ico";

const VERIFIED_IMAGE_PARTNERS = [
  {
    id: "wise-study",
    name: "Wise Study",
    src: "https://i.ibb.co/nN5BWprn/Chat-GPT-Image-Nov-1-2025-04-08-10-PM-min.png",
    alt: "Wise Study — Techneest Academy partner company",
  },
  {
    id: "digital-way",
    name: "Digital Way",
    src: "https://i.ibb.co/KpxNVHhN/Chat-GPT-Image-Nov-1-2025-04-01-48-PM-min.png",
    alt: "Digital Way — Techneest Academy partner company",
  },
  {
    id: "edunova",
    name: "EduNova",
    src: "https://i.ibb.co/fdSqbx14/Chat-GPT-Image-Nov-1-2025-04-16-52-PM-min.png",
    alt: "EduNova — Techneest Academy partner company",
  },
];

const VERIFIED_BRAND_PARTNERS = [
  {
    id: "yorker-india",
    name: "Yorker India",
    sector: "Travel & Hospitality Tech",
    icon: Globe,
    accent: "bg-blue-50 text-brand",
  },
  {
    id: "devxnexus",
    name: "DevxNexus",
    sector: "API & DevTools Platform",
    icon: Code2,
    accent: "bg-indigo-50 text-iris",
  },
  {
    id: "mn-infratech",
    name: "MN Infratech",
    sector: "Real Estate & Digital",
    icon: Home,
    accent: "bg-cyan-50 text-sky-600",
  },
];

export default function PartnerSection() {
  const [imgErrors, setImgErrors] = useState({});

  return (
    <section
      aria-label="Partner companies and student placements"
      className="relative overflow-hidden bg-white py-10 md:py-14"
    >
      {/* Subtle brand glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-aqua/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-6 h-72 w-72 rounded-full bg-iris/10 blur-3xl"
      />

      {/* Decorative SVG assets */}
      <img
        src={patternDots}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-10 hidden w-16 opacity-35 hue-rotate-[95deg] sm:block"
      />
      <img
        src={shapeSparkle}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 hidden w-10 opacity-45 sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[95rem] px-4 sm:px-6 lg:px-8">
        {/* TOP ROW: HEADING + PROMINENT 200+ PLACEMENT HIGHLIGHT */}
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="min-w-0 lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-softdeep bg-canvas px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand shadow-sm">
              <Handshake size={14} aria-hidden="true" />
              {PARTNER_COMPANIES_CONTENT.badge}
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-4xl">
              {PARTNER_COMPANIES_CONTENT.title}{" "}
              <span className="text-gradient">
                {PARTNER_COMPANIES_CONTENT.highlight}
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {PARTNER_COMPANIES_CONTENT.subtitle}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {PARTNER_COMPANIES_CONTENT.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-navy shadow-sm"
                >
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PROMINENT PLACEMENT ACHIEVEMENT CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="min-w-0 lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-softdeep bg-white p-5 shadow-lift sm:p-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1.5 bg-brand-gradient"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-soft blur-2xl"
              />

              <div className="relative flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-warm-gradient text-white shadow-lg shadow-coral/25 sm:h-14 sm:w-14">
                  <Award size={24} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-warm sm:text-[11px]">
                    <TrendingUp size={11} aria-hidden="true" />
                    Placement Milestone
                  </span>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2">
                    <p className="bg-brand-gradient bg-clip-text text-3xl font-extrabold leading-none text-transparent sm:text-5xl">
                      <CountUp value={200} suffix="+" />
                    </p>
                    <span className="text-sm font-bold text-navy sm:text-base">
                      {PARTNER_COMPANIES_CONTENT.placementStat.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">
                    {PARTNER_COMPANIES_CONTENT.placementStat.detail}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <img
                    src={maxifyLogo}
                    alt="Maxify Web Solution"
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                  <span>Includes Maxify Web Solution &amp; partners</span>
                </span>
                <Link
                  to="/internship"
                  className="group inline-flex items-center gap-1 text-xs font-bold text-brand transition-colors hover:text-iris"
                >
                  Career Path
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* PARTNER COMPANIES LOGO GRID */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-10 lg:grid-cols-4">
          {/* Card 1: Lead Partner — Maxify Web Solution with maxify-logo.ico */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="group flex min-h-[104px] flex-col items-center justify-center rounded-2xl border border-softdeep bg-white p-4 text-center shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift sm:min-h-[116px] sm:p-5"
          >
            <span className="mb-2 inline-flex items-center rounded-full bg-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand">
              Lead Partner
            </span>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-canvas p-1.5 shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10">
                <img
                  src={maxifyLogo}
                  alt="Maxify Web Solution logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <div className="min-w-0 text-left">
                <p className="truncate text-xs font-extrabold leading-tight text-navy sm:text-sm">
                  Maxify Web Solution
                </p>
                <p className="truncate text-[10px] font-medium text-muted sm:text-[11px]">
                  Agency &amp; Tech Partner
                </p>
              </div>
            </div>
          </motion.div>

          {/* Cards 2–4: Verified Image Partner Logos (Wise Study, Digital Way, EduNova) */}
          {VERIFIED_IMAGE_PARTNERS.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (idx + 1) * 0.05 }}
              className="group flex min-h-[104px] items-center justify-center rounded-2xl border border-line bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-softdeep hover:shadow-lift sm:min-h-[116px] sm:p-5"
            >
              {imgErrors[partner.id] ? (
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-soft text-brand">
                    <BriefcaseBusiness size={16} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-navy sm:text-sm">
                    {partner.name}
                  </span>
                </div>
              ) : (
                <img
                  src={partner.src}
                  alt={partner.alt}
                  loading="lazy"
                  onError={() =>
                    setImgErrors((p) => ({ ...p, [partner.id]: true }))
                  }
                  className="max-h-11 w-auto max-w-[140px] object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 sm:max-h-12 sm:max-w-[160px]"
                />
              )}
            </motion.div>
          ))}

          {/* Cards 5–7: Verified Industry Collaborators from Techneest Ecosystem */}
          {VERIFIED_BRAND_PARTNERS.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (idx + 4) * 0.05 }}
                className="group flex min-h-[104px] items-center justify-center rounded-2xl border border-line bg-white p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-softdeep hover:shadow-lift sm:min-h-[116px] sm:p-5"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${partner.accent} transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-left">
                    <p className="truncate text-xs font-extrabold leading-tight text-navy sm:text-sm">
                      {partner.name}
                    </p>
                    <p className="truncate text-[10px] font-medium text-muted sm:text-[11px]">
                      {partner.sector}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Card 8: Placement Network CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.35 }}
            className="group flex min-h-[104px] flex-col items-center justify-center rounded-2xl border border-dashed border-softdeep bg-soft/60 p-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-white hover:shadow-card sm:min-h-[116px] sm:p-5"
          >
            <p className="bg-brand-gradient bg-clip-text text-lg font-extrabold text-transparent sm:text-2xl">
              200+ Placed
            </p>
            <p className="mt-0.5 text-[11px] font-semibold text-navy sm:text-xs">
              Across Partner Companies
            </p>
            <Link
              to="/courses"
              className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-brand hover:text-iris"
            >
              Join Next Batch
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
