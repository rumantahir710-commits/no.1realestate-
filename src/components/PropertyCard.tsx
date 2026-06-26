"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import type { Property } from "@/data/properties";
import { formatPrice } from "@/data/properties";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const statusLabel: Record<Property["status"], string> = {
  "for-sale": "For Sale",
  "for-rent": "For Rent",
  sold: "Sold",
};

const statusColor: Record<Property["status"], string> = {
  "for-sale": "bg-[#1B3A6B] text-white",
  "for-rent": "bg-[#8B5E3C] text-white",
  sold: "bg-gray-400 text-white",
};

export default function PropertyCard({ property, index = 0 }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/properties/${property.slug}`} className="group block">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
          {/* Image */}
          <div className="relative h-60 overflow-hidden">
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span
              className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full ${statusColor[property.status]}`}
            >
              {statusLabel[property.status]}
            </span>
            <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-[#1B3A6B] text-xs font-semibold px-3 py-1 rounded-full capitalize">
              {property.type}
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-lg font-bold text-[#1B3A6B] leading-tight group-hover:text-[#8B5E3C] transition-colors">
                {property.title}
              </h3>
              <p className="text-xl font-bold text-[#8B5E3C] whitespace-nowrap">
                {formatPrice(property.price, property.status)}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
              <MapPin size={13} className="shrink-0" />
              <span>{property.location}</span>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
              <span className="flex items-center gap-1.5">
                <Bed size={15} className="text-[#1B3A6B]" />
                <span className="font-medium">{property.beds}</span>
                <span className="text-gray-400">beds</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Bath size={15} className="text-[#1B3A6B]" />
                <span className="font-medium">{property.baths}</span>
                <span className="text-gray-400">baths</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Square size={15} className="text-[#1B3A6B]" />
                <span className="font-medium">{property.sqft.toLocaleString()}</span>
                <span className="text-gray-400">sqft</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
