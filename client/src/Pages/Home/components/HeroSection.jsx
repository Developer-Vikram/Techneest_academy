import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Handshake,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

import {
  HERO_CTAS,
  HERO_FLOATING_CARDS,
  HERO_HIGHLIGHTS,
  HERO_PARTNERSHIP,
  HERO_SLIDES,
  HERO_TRUST_METRICS,
} from "../../../Data/content";
import { HERO_SLIDES_IMAGES } from "../../../Data/images";

import shapeSpark from "../../../assets/light.svg";
import maxifyLogo from "../../../assets/maxify-logo.ico";
import shapeDots from "../../../assets/shape-1 edu.svg";
import shapeBlob from "../../../assets/shape-1_4.svg";
import shapeCrown from "../../../assets/shape-1_5.svg";

const slides = HERO_SLIDES.map((slide, i) => ({
  ...slide,
  image: HERO_SLIDES_IMAGES[i % HERO_SLIDES_IMAGES.length],
}));

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const HeroSection = () => {
  const swiperRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  /* Pause auto-play when the hero visual has keyboard focus */
  useEffect(() => {
    const node = swiperRef.current?.el;
    if (!node) return;

    const pause = () => swiperRef.current?.swiper?.autoplay?.pause();
    const resume = () => {
      if (!prefersReducedMotion())
        swiperRef.current?.swiper?.autoplay?.resume();
    };

    node.addEventListener("focusin", pause);
    node.addEventListener("focusout", resume);
    return () => {
      node.removeEventListener("focusin", pause);
      node.removeEventListener("focusout", resume);
    };
  }, []);

  const currentSlide = slides[activeSlide] || slides[0];

  return (
    <section
      aria-label="Techneest Academy hero"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#F6F9FF] to-canvas pb-10 pt-6 md:pb-14 md:pt-8 lg:pb-16 lg:pt-10"
    >
      {/* Subtle ambient light-theme glows echoing logo colors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 h-[420px] w-[420px] rounded-full bg-aqua/15 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-8 h-[460px] w-[460px] rounded-full bg-brand/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-iris/10 blur-[100px]"
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "radial-gradient(#D9E4FF 1.25px, transparent 1.25px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse at top left, black 25%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top left, black 25%, transparent 75%)",
        }}
      />

      {/* Decorative SVG assets from assets folder */}
      <img
        src={shapeDots}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-12 hidden w-11 opacity-55 hue-rotate-[95deg] sm:block lg:left-8"
      />
      <img
        src={shapeSpark}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[46%] top-10 hidden w-9 opacity-60 animate-floatSlow lg:block"
      />
      <img
        src={shapeCrown}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-6 hidden w-16 opacity-60 sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[95rem] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* ================= LEFT: PARTNERSHIP + HEADING + CTAs ================= */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-6">
            {/* Integrated Partnership Lockup */}
            <div className="mb-4 inline-flex w-full max-w-xl flex-col gap-2 rounded-2xl border border-softdeep bg-white p-3 shadow-card sm:mb-5 sm:w-auto sm:p-3.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand sm:text-[11px]">
                  <Handshake size={12} aria-hidden="true" />
                  {HERO_PARTNERSHIP.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold text-warm sm:text-[11px]">
                  <Sparkles size={11} aria-hidden="true" />
                  Official Collaboration
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 sm:gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-line bg-canvas px-2.5 py-1.5 sm:px-3">
                  <img
                    src="/techneest-logo.png"
                    alt="Techneest Academy"
                    className="h-5 w-auto object-contain sm:h-6"
                  />
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-extrabold text-white shadow-sm"
                >
                  ×
                </span>

                <div className="flex items-center gap-2 rounded-xl border border-softdeep bg-soft/70 px-2.5 py-1.5 sm:px-3">
                  <img
                    src={maxifyLogo}
                    alt="Maxify Web Solution logo"
                    className="h-5 w-5 shrink-0 object-contain sm:h-6 sm:w-6"
                  />
                  <span className="text-xs font-extrabold tracking-tight text-navy sm:text-sm">
                    {HERO_PARTNERSHIP.partner}
                  </span>
                </div>
              </div>

              <p className="text-xs font-medium leading-snug text-muted">
                {HERO_PARTNERSHIP.summary}
              </p>
            </div>

            {/* Eyebrow badge */}
            <div className="mb-2.5 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy shadow-sm sm:px-3.5 sm:text-xs">
                <GraduationCap
                  size={14}
                  className="shrink-0 text-brand"
                  aria-hidden="true"
                />
                {currentSlide.badge}
              </span>
            </div>

            {/* Main H1 */}
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-navy sm:text-4xl lg:text-5xl xl:text-[3.35rem]">
              {currentSlide.title1}
              <span className="mt-1 block text-gradient py-2">
                {currentSlide.title2}
              </span>
            </h1>

            {/* Supporting description */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base md:text-lg">
              {currentSlide.text}
            </p>

            {/* Key Value Highlights */}
            <ul className="mt-5 grid max-w-xl grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5">
              {HERO_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-navy sm:gap-2.5 sm:text-sm"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-soft text-brand">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center">
              <Link
                to={HERO_CTAS.primary.path}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-iris/40 sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                {HERO_CTAS.primary.label}
                <ArrowRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to={HERO_CTAS.secondary.path}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-navy/15 bg-white px-6 py-3 text-sm font-bold text-navy shadow-card transition-all duration-300 hover:border-brand hover:bg-soft hover:text-brand sm:w-auto sm:px-7 sm:py-3.5 sm:text-base"
              >
                <BriefcaseBusiness size={17} aria-hidden="true" />
                {HERO_CTAS.secondary.label}
              </Link>
            </div>

            {/* Trust Metric Strip */}
            <div className="mt-6 grid max-w-lg grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white/90 py-3 shadow-card backdrop-blur-sm sm:mt-7">
              {HERO_TRUST_METRICS.map((metric) => (
                <div key={metric.label} className="px-2 text-center sm:px-4">
                  <p className="bg-brand-gradient bg-clip-text text-lg font-extrabold leading-none text-transparent sm:text-2xl">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-[10px] font-semibold leading-tight text-muted sm:text-xs">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ================= RIGHT: LIGHT VISUAL SHOWCASE ================= */}
          <div className="relative min-w-0 w-full lg:col-span-6 xl:col-span-6">
            {/* Decorative organic blob behind visual */}
            <img
              src={shapeBlob}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 hidden w-48 opacity-85 sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -left-6 hidden h-36 w-36 rounded-3xl border-2 border-dashed border-softdeep sm:block"
            />

            {/* Main Framed Slider */}
            <div className="relative w-full rounded-[1.5rem] border border-line bg-white p-2 shadow-2xl shadow-brand/10 sm:rounded-[2rem] sm:p-3">
              <div className="relative w-full overflow-hidden rounded-[1.2rem] bg-soft sm:rounded-[1.5rem]">
                <Swiper
                  ref={swiperRef}
                  modules={[EffectFade, Autoplay, Pagination]}
                  effect="fade"
                  fadeEffect={{ crossFade: true }}
                  speed={700}
                  loop
                  onSlideChange={(swiper) => setActiveSlide(swiper.realIndex)}
                  autoplay={
                    prefersReducedMotion()
                      ? false
                      : {
                          delay: 5500,
                          disableOnInteraction: false,
                          pauseOnMouseEnter: true,
                        }
                  }
                  pagination={{
                    clickable: true,
                    bulletClass: "swiper-hero-light-bullet",
                    bulletActiveClass: "swiper-hero-light-bullet-active",
                  }}
                  className="hero-light-swiper w-full"
                >
                  {slides.map((slide, index) => (
                    <SwiperSlide key={slide.title1}>
                      <div className="relative h-[230px] w-full sm:h-[330px] lg:h-[400px] xl:h-[430px]">
                        {imgErrors[index] ? (
                          <div
                            className="img-fallback flex h-full w-full items-center justify-center p-6 text-center"
                            aria-hidden="true"
                          >
                            <p className="text-sm font-bold text-white/90">
                              {slide.badge}
                            </p>
                          </div>
                        ) : (
                          <img
                            src={slide.image}
                            alt={`${slide.title1} ${slide.title2}`}
                            loading="eager"
                            fetchPriority={index === 0 ? "high" : undefined}
                            onError={() =>
                              setImgErrors((p) => ({ ...p, [index]: true }))
                            }
                            className="block h-full w-full object-cover"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-navy/65 via-navy/10 to-transparent"
                        />
                        <div className="absolute bottom-9 left-4 right-4 z-10 flex items-center justify-between gap-3 sm:bottom-10 sm:left-5 sm:right-5">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy shadow-md backdrop-blur-sm sm:px-3.5 sm:py-1.5 sm:text-xs">
                            <span className="h-2 w-2 rounded-full bg-brand-gradient" />
                            {slide.badge}
                          </span>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>

            {/* Floating Highlight Cards (Desktop/Tablet overlay; clean 2-col grid on mobile) */}
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:mt-0 sm:block">
              <div className="glass-light flex items-center gap-3 rounded-2xl p-3 shadow-card sm:absolute sm:left-3 sm:top-5 sm:z-20 sm:max-w-[260px] sm:p-3.5 sm:shadow-lift lg:-left-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-1.5 shadow-sm">
                  <img
                    src={maxifyLogo}
                    alt="Maxify Web Solution"
                    className="h-full w-full object-contain"
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-navy sm:text-sm">
                    {HERO_FLOATING_CARDS[0].title}
                  </p>
                  <p className="truncate text-[11px] font-medium text-muted sm:text-xs">
                    {HERO_FLOATING_CARDS[0].meta}
                  </p>
                </div>
              </div>

              <div className="glass-light flex items-center gap-3 rounded-2xl p-3 shadow-card sm:absolute sm:-bottom-4 sm:right-4 sm:z-20 sm:max-w-[250px] sm:p-3.5 sm:shadow-lift lg:right-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-warm-gradient text-white shadow-md">
                  <Award size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-navy sm:text-sm">
                    {HERO_FLOATING_CARDS[1].title}
                  </p>
                  <p className="truncate text-[11px] font-medium text-muted sm:text-xs">
                    {HERO_FLOATING_CARDS[1].meta}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Light-theme Hero Pagination Dots */}
      <style>{`
        .hero-light-swiper .swiper-hero-light-bullet {
          display: inline-block;
          width: 9px;
          height: 9px;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.55);
          margin: 0 4px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .hero-light-swiper .swiper-hero-light-bullet-active {
          width: 26px;
          background: linear-gradient(90deg, #22D3EE, #1D6BFF);
        }
        .hero-light-swiper .swiper-pagination-bullets {
          bottom: 14px;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
