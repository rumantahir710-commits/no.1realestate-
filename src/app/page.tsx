"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Search,
  Shield,
  Award,
  Clock,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";
import AnimatedCounter from "@/components/AnimatedCounter";
import Button from "@/components/Button";
import { featuredProperties } from "@/data/properties";

const testimonials = [
  {
    name: "Alexandra Chen",
    role: "Tech Executive",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop",
    quote:
      "Prestige Estates found us our dream home in Pacific Palisades within three weeks. Sarah's market knowledge is unparalleled — she knew about the listing before it even went public.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "Film Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop",
    quote:
      "I've bought and sold properties all over the world. The team here operates at a level I've rarely encountered — meticulous, discreet, and genuinely invested in the outcome.",
    rating: 5,
  },
  {
    name: "Isabelle Moreau",
    role: "Fashion Designer",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop",
    quote:
      "James understood my aesthetic from our very first conversation. He didn't just find me a house — he found me a home that reflects who I am. Exceptional service.",
    rating: 5,
  },
];

const features = [
  {
    icon: Shield,
    title: "Trust & Discretion",
    desc: "Every transaction is handled with absolute confidentiality and the highest ethical standards.",
  },
  {
    icon: Award,
    title: "Award-Winning Agency",
    desc: "Ranked #1 luxury real estate agency in Southern California for five consecutive years.",
  },
  {
    icon: Clock,
    title: "Always Available",
    desc: "Our dedicated agents are available around the clock to guide you through every decision.",
  },
  {
    icon: TrendingUp,
    title: "Market Intelligence",
    desc: "Deep data insights and off-market access give our clients an unrivalled advantage.",
  },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [searchForm, setSearchForm] = useState({ location: "", type: "", price: "" });

  const prev = () => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setTestimonialIdx((i) => (i + 1) % testimonials.length);

  return (
    <>
      <Navbar />

      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&h=1200&fit=crop"
            alt="Luxury property hero"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f2444]/90 via-[#1B3A6B]/70 to-transparent" />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-16"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-[#8B5E3C] text-sm font-semibold tracking-[0.2em] uppercase mb-5"
          >
            California&apos;s Finest Properties
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[0.95] tracking-tight mb-6 max-w-3xl"
          >
            Find Your
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5E3C] to-[#a8754f]">
              Perfect
            </span>
            <br />
            Address.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="text-white/70 text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
          >
            Extraordinary homes for extraordinary people. Prestige Estates brings you exclusive access to Southern California&apos;s finest luxury properties.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 flex flex-col md:flex-row gap-2 max-w-2xl"
          >
            <input
              type="text"
              placeholder="Location (e.g. Beverly Hills)"
              value={searchForm.location}
              onChange={(e) => setSearchForm((f) => ({ ...f, location: e.target.value }))}
              className="flex-1 bg-white/10 text-white placeholder-white/40 px-4 py-3 rounded-xl text-sm focus:outline-none focus:bg-white/20 transition-colors"
            />
            <select
              value={searchForm.type}
              onChange={(e) => setSearchForm((f) => ({ ...f, type: e.target.value }))}
              className="bg-white/10 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:bg-white/20 transition-colors appearance-none cursor-pointer"
            >
              <option value="" className="text-gray-800">Any Type</option>
              <option value="house" className="text-gray-800">House</option>
              <option value="apartment" className="text-gray-800">Apartment</option>
              <option value="villa" className="text-gray-800">Villa</option>
              <option value="penthouse" className="text-gray-800">Penthouse</option>
            </select>
            <select
              value={searchForm.price}
              onChange={(e) => setSearchForm((f) => ({ ...f, price: e.target.value }))}
              className="bg-white/10 text-white px-4 py-3 rounded-xl text-sm focus:outline-none focus:bg-white/20 transition-colors appearance-none cursor-pointer"
            >
              <option value="" className="text-gray-800">Any Price</option>
              <option value="0-2000000" className="text-gray-800">Under $2M</option>
              <option value="2000000-5000000" className="text-gray-800">$2M – $5M</option>
              <option value="5000000-10000000" className="text-gray-800">$5M – $10M</option>
              <option value="10000000" className="text-gray-800">$10M+</option>
            </select>
            <Link
              href={`/properties?location=${searchForm.location}&type=${searchForm.type}&price=${searchForm.price}`}
              className="bg-[#8B5E3C] hover:bg-[#6b4828] text-white px-5 py-3 rounded-xl flex items-center gap-2 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Search size={16} />
              Search
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            {[
              { value: "850+", label: "Properties Sold" },
              { value: "$2.4B", label: "Total Volume" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2">
                <span className="text-white font-bold">{s.value}</span>
                <span className="text-white/50 text-sm">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-xs tracking-[0.15em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"
          />
        </motion.div>
      </section>

      {/* ─── FEATURED PROPERTIES ──────────────────────────────────── */}
      <section className="py-24 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Curated Selection"
              title="Featured Properties"
              subtitle="Hand-picked listings from our most coveted addresses."
            />
            <Button href="/properties" variant="outline" size="md" className="shrink-0">
              View all listings <ArrowRight size={15} />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {featuredProperties.slice(0, 6).map((p, i) => (
              <PropertyCard key={p.id} property={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAND ───────────────────────────────────────────── */}
      <section className="py-20 bg-[#1B3A6B]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { end: 850, suffix: "+", label: "Properties Sold", desc: "Over a decade of deals" },
              { end: 2400, prefix: "$", suffix: "M+", label: "Total Volume", desc: "In transaction value" },
              { end: 98, suffix: "%", label: "Client Satisfaction", desc: "Based on post-sale surveys" },
              { end: 15, suffix: " yrs", label: "Experience", desc: "In luxury real estate" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} prefix={stat.prefix} />
                </div>
                <div className="text-white font-semibold mb-1">{stat.label}</div>
                <div className="text-white/40 text-sm">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ────────────────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow="Why Prestige Estates"
                title="A Different Kind of Agency"
                subtitle="We believe exceptional properties deserve an exceptional approach. Our clients aren't transactions — they're relationships."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
                {features.map((f, i) => (
                  <motion.div
                    key={f.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#1B3A6B]/8 flex items-center justify-center mb-3 group-hover:bg-[#8B5E3C] transition-colors duration-300">
                      <f.icon size={20} className="text-[#1B3A6B] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-bold text-[#1B3A6B] mb-1.5">{f.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative h-[580px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=1000&fit=crop"
                  alt="Luxury living room"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2444]/30 to-transparent" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 w-52">
                <div className="text-3xl font-black text-[#1B3A6B] mb-1">#1</div>
                <div className="text-sm font-semibold text-gray-700">Luxury Agency</div>
                <div className="text-xs text-gray-400">Southern California, 2024</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────── */}
      <section className="py-24 bg-[#FAFAF7]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeading
            eyebrow="Client Stories"
            title="What Our Clients Say"
            centered
          />

          <div className="mt-14 relative max-w-3xl mx-auto">
            <motion.div
              key={testimonialIdx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[testimonialIdx].rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-[#8B5E3C] text-[#8B5E3C]" />
                ))}
              </div>
              <blockquote className="text-xl md:text-2xl font-medium text-[#1B3A6B] leading-relaxed mb-8">
                &ldquo;{testimonials[testimonialIdx].quote}&rdquo;
              </blockquote>
              <div className="flex items-center justify-center gap-3">
                <Image
                  src={testimonials[testimonialIdx].avatar}
                  alt={testimonials[testimonialIdx].name}
                  width={48}
                  height={48}
                  className="rounded-full object-cover"
                />
                <div className="text-left">
                  <div className="font-semibold text-[#1B3A6B]">{testimonials[testimonialIdx].name}</div>
                  <div className="text-sm text-gray-400">{testimonials[testimonialIdx].role}</div>
                </div>
              </div>
            </motion.div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border-2 border-[#1B3A6B] text-[#1B3A6B] flex items-center justify-center hover:bg-[#1B3A6B] hover:text-white transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setTestimonialIdx(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === testimonialIdx ? "bg-[#1B3A6B] w-6" : "bg-gray-300 w-2"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border-2 border-[#1B3A6B] text-[#1B3A6B] flex items-center justify-center hover:bg-[#1B3A6B] hover:text-white transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ──────────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920&h=800&fit=crop"
          alt="Luxury estate CTA"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#0f2444]/85" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center"
        >
          <p className="text-[#8B5E3C] text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Ready to Begin?
          </p>
          <h2 className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight mb-6">
            Your Dream Property Awaits
          </h2>
          <p className="text-white/60 text-lg mb-10 leading-relaxed">
            Schedule a private consultation with one of our specialist agents and let us find your perfect match.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/contact" variant="secondary" size="lg">
              Schedule a Consultation
            </Button>
            <Button href="/properties" size="lg" className="border-2 border-white/30 bg-transparent text-white hover:bg-white hover:text-[#1B3A6B]">
              Browse Properties
            </Button>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}
