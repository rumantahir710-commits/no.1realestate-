"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import {
  Bed,
  Bath,
  Square,
  Car,
  Calendar,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Phone,
  Mail,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import { use } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Button from "@/components/Button";
import { getPropertyBySlug } from "@/data/properties";

export default function PropertyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const property = getPropertyBySlug(slug);

  if (!property) notFound();

  const [imgIdx, setImgIdx] = useState(0);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", date: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const prevImg = () => setImgIdx((i) => (i - 1 + property.images.length) % property.images.length);
  const nextImg = () => setImgIdx((i) => (i + 1) % property.images.length);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const statusColors: Record<string, string> = {
    "for-sale": "bg-[#1B3A6B] text-white",
    "for-rent": "bg-[#8B5E3C] text-white",
    sold: "bg-gray-400 text-white",
  };
  const statusLabels: Record<string, string> = {
    "for-sale": "For Sale",
    "for-rent": "For Rent",
    sold: "Sold",
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5">
          <Link href="/properties" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1B3A6B] transition-colors">
            <ArrowLeft size={14} /> Back to Properties
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left: main content */}
            <div className="lg:col-span-2 space-y-10">
              {/* Gallery */}
              <div className="relative rounded-3xl overflow-hidden bg-gray-100">
                <div className="relative h-[480px]">
                  <motion.div
                    key={imgIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={property.images[imgIdx]}
                      alt={`${property.title} – image ${imgIdx + 1}`}
                      fill
                      className="object-cover"
                      priority={imgIdx === 0}
                    />
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-between px-4">
                    <button onClick={prevImg} aria-label="Previous image" className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white shadow transition-all">
                      <ChevronLeft size={18} />
                    </button>
                    <button onClick={nextImg} aria-label="Next image" className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white shadow transition-all">
                      <ChevronRight size={18} />
                    </button>
                  </div>
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {property.images.map((_, i) => (
                      <button key={i} onClick={() => setImgIdx(i)} aria-label={`Go to image ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${i === imgIdx ? "bg-white w-6" : "bg-white/50 w-1.5"}`} />
                    ))}
                  </div>
                  <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full ${statusColors[property.status]}`}>
                    {statusLabels[property.status]}
                  </span>
                </div>
                {/* Thumbs */}
                <div className="flex gap-2 p-3 bg-white">
                  {property.images.map((img, i) => (
                    <button key={i} onClick={() => setImgIdx(i)} aria-label={`Thumbnail ${i + 1}`}
                      className={`relative h-16 w-24 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${i === imgIdx ? "border-[#1B3A6B]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                      <Image src={img} alt="" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Title & price */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-black text-[#1B3A6B] leading-tight mb-2">
                      {property.title}
                    </h1>
                    <div className="flex items-center gap-2 text-gray-500">
                      <MapPin size={14} />
                      <span className="text-sm">{property.address}</span>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    <p className="text-3xl font-black text-[#8B5E3C]">{property.priceLabel}</p>
                    <p className="text-xs text-gray-400 mt-1 capitalize">{property.type}</p>
                  </div>
                </div>

                {/* Specs bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 p-5 bg-[#FAFAF7] rounded-2xl">
                  {[
                    { icon: Bed, label: "Bedrooms", value: property.beds },
                    { icon: Bath, label: "Bathrooms", value: property.baths },
                    { icon: Square, label: "Square Feet", value: property.sqft.toLocaleString() },
                    { icon: Car, label: "Garage", value: `${property.garage} cars` },
                  ].map((s) => (
                    <div key={s.label} className="text-center">
                      <div className="flex justify-center mb-1">
                        <s.icon size={18} className="text-[#8B5E3C]" />
                      </div>
                      <div className="font-bold text-[#1B3A6B] text-lg">{s.value}</div>
                      <div className="text-xs text-gray-400">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-xl font-bold text-[#1B3A6B] mb-3">About This Property</h2>
                <p className="text-gray-600 leading-relaxed">{property.description}</p>
              </div>

              {/* Features */}
              <div>
                <h2 className="text-xl font-bold text-[#1B3A6B] mb-4">Property Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {property.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 size={16} className="text-[#8B5E3C] shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Details */}
              <div>
                <h2 className="text-xl font-bold text-[#1B3A6B] mb-4">Property Details</h2>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "Property Type", value: property.type },
                    { label: "Year Built", value: property.yearBuilt },
                    { label: "City", value: property.city },
                    { label: "State", value: property.state },
                    { label: "Bedrooms", value: property.beds },
                    { label: "Bathrooms", value: property.baths },
                    { label: "Square Feet", value: property.sqft.toLocaleString() },
                    { label: "Garage", value: `${property.garage} cars` },
                  ].map((d) => (
                    <div key={d.label} className="flex justify-between py-2.5 border-b border-gray-100 text-sm">
                      <span className="text-gray-500">{d.label}</span>
                      <span className="font-medium text-[#1B3A6B] capitalize">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div>
                <h2 className="text-xl font-bold text-[#1B3A6B] mb-4">Location</h2>
                <div className="h-64 rounded-2xl bg-[#1B3A6B]/8 flex items-center justify-center border border-[#1B3A6B]/10">
                  <div className="text-center text-gray-400">
                    <MapPin size={32} className="mx-auto mb-2 text-[#1B3A6B]/40" />
                    <p className="text-sm">{property.address}</p>
                    <p className="text-xs mt-1">Map integration available with Google Maps API</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: sidebar */}
            <div className="space-y-6">
              {/* Agent card */}
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Your Agent</h3>
                <div className="flex items-center gap-3 mb-5">
                  <Image
                    src={property.agent.image}
                    alt={property.agent.name}
                    width={56}
                    height={56}
                    className="rounded-full object-cover ring-2 ring-[#8B5E3C]/20"
                  />
                  <div>
                    <div className="font-bold text-[#1B3A6B]">{property.agent.name}</div>
                    <div className="text-xs text-gray-400">{property.agent.title}</div>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm mb-5">
                  <a href={`tel:${property.agent.phone}`} className="flex items-center gap-2 text-gray-600 hover:text-[#1B3A6B] transition-colors">
                    <Phone size={14} className="text-[#8B5E3C]" /> {property.agent.phone}
                  </a>
                  <a href={`mailto:${property.agent.email}`} className="flex items-center gap-2 text-gray-600 hover:text-[#1B3A6B] transition-colors">
                    <Mail size={14} className="text-[#8B5E3C]" /> {property.agent.email}
                  </a>
                </div>

                {/* Viewing form */}
                <div className="border-t border-gray-100 pt-5">
                  <h3 className="font-bold text-[#1B3A6B] mb-4">Schedule a Viewing</h3>
                  {submitted ? (
                    <div className="text-center py-6">
                      <CheckCircle2 size={40} className="mx-auto text-green-500 mb-3" />
                      <p className="font-semibold text-[#1B3A6B]">Request Sent!</p>
                      <p className="text-sm text-gray-400 mt-1">We&apos;ll be in touch within 24 hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-3">
                      {[
                        { name: "name", placeholder: "Full Name", type: "text" },
                        { name: "email", placeholder: "Email Address", type: "email" },
                        { name: "phone", placeholder: "Phone Number", type: "tel" },
                        { name: "date", placeholder: "", type: "date" },
                      ].map((field) => (
                        <input
                          key={field.name}
                          type={field.type}
                          required
                          placeholder={field.placeholder}
                          value={formData[field.name as keyof typeof formData]}
                          onChange={(e) => setFormData((f) => ({ ...f, [field.name]: e.target.value }))}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#1B3A6B] transition-colors"
                        />
                      ))}
                      <textarea
                        placeholder="Message (optional)"
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData((f) => ({ ...f, message: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#1B3A6B] transition-colors resize-none"
                      />
                      <Button type="submit" variant="primary" size="md" className="w-full justify-center">
                        <Calendar size={15} /> Request Viewing
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
