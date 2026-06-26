"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SectionHeading from "@/components/SectionHeading";
import { properties, type PropertyType, type PropertyStatus } from "@/data/properties";

const types: { value: PropertyType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "house", label: "House" },
  { value: "apartment", label: "Apartment" },
  { value: "villa", label: "Villa" },
  { value: "penthouse", label: "Penthouse" },
  { value: "townhouse", label: "Townhouse" },
];

const statuses: { value: PropertyStatus | "all"; label: string }[] = [
  { value: "all", label: "Any Status" },
  { value: "for-sale", label: "For Sale" },
  { value: "for-rent", label: "For Rent" },
];

const priceRanges = [
  { value: "all", label: "Any Price" },
  { value: "0-2000000", label: "Under $2M" },
  { value: "2000000-5000000", label: "$2M – $5M" },
  { value: "5000000-10000000", label: "$5M – $10M" },
  { value: "10000000-999999999", label: "$10M+" },
];

const sortOptions = [
  { value: "default", label: "Featured First" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "beds-desc", label: "Most Bedrooms" },
  { value: "sqft-desc", label: "Largest First" },
];

export default function PropertiesPage() {
  const [type, setType] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [price, setPrice] = useState<string>("all");
  const [sort, setSort] = useState("default");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = [...properties];
    if (type !== "all") result = result.filter((p) => p.type === type);
    if (status !== "all") result = result.filter((p) => p.status === status);
    if (price !== "all") {
      const [min, max] = price.split("-").map(Number);
      result = result.filter((p) => p.price >= min && p.price <= max);
    }
    switch (sort) {
      case "price-asc": result.sort((a, b) => a.price - b.price); break;
      case "price-desc": result.sort((a, b) => b.price - a.price); break;
      case "beds-desc": result.sort((a, b) => b.beds - a.beds); break;
      case "sqft-desc": result.sort((a, b) => b.sqft - a.sqft); break;
      default: result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }
    return result;
  }, [type, status, price, sort]);

  const activeFilters = [type !== "all" && type, status !== "all" && status, price !== "all" && price].filter(Boolean);

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="py-16 bg-[#1B3A6B]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeading
              eyebrow="Our Listings"
              title="All Properties"
              subtitle={`${properties.length} exceptional properties across Southern California.`}
              light
            />
          </div>
        </section>

        {/* Filters */}
        <section className="sticky top-[72px] z-30 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Type pills */}
              <div className="flex gap-2 flex-wrap">
                {types.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setType(t.value)}
                    className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                      type === t.value
                        ? "bg-[#1B3A6B] text-white border-[#1B3A6B]"
                        : "bg-white text-gray-600 border-gray-200 hover:border-[#1B3A6B] hover:text-[#1B3A6B]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="h-6 w-px bg-gray-200 hidden md:block" />

              {/* Status & Price selects */}
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="text-sm border border-gray-200 rounded-full px-4 py-2 text-gray-600 focus:outline-none focus:border-[#1B3A6B] cursor-pointer"
              >
                {statuses.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <select
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="text-sm border border-gray-200 rounded-full px-4 py-2 text-gray-600 focus:outline-none focus:border-[#1B3A6B] cursor-pointer"
              >
                {priceRanges.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>

              <div className="ml-auto flex items-center gap-3">
                {activeFilters.length > 0 && (
                  <button
                    onClick={() => { setType("all"); setStatus("all"); setPrice("all"); }}
                    className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <X size={12} /> Clear filters
                  </button>
                )}
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="text-sm border border-gray-200 rounded-full px-4 py-2 text-gray-600 focus:outline-none focus:border-[#1B3A6B] cursor-pointer"
                >
                  {sortOptions.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-12 bg-[#FAFAF7] min-h-[60vh]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-gray-500">
                Showing <span className="font-semibold text-[#1B3A6B]">{filtered.length}</span> properties
              </p>
            </div>

            {filtered.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
                {filtered.map((p, i) => (
                  <PropertyCard key={p.id} property={p} index={i} />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <div className="text-6xl mb-4">🏠</div>
                <h3 className="text-xl font-bold text-[#1B3A6B] mb-2">No properties found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters to see more results.</p>
                <button
                  onClick={() => { setType("all"); setStatus("all"); setPrice("all"); }}
                  className="text-sm font-semibold text-[#8B5E3C] hover:underline"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
