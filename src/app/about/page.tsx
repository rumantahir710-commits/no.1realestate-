"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Globe, Star, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";

const team = [
  {
    name: "Catherine Blackwell",
    title: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
    bio: "25 years brokering landmark transactions across Southern California's most exclusive markets.",
  },
  {
    name: "James Harrington",
    title: "Head of Sales",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    bio: "Specialist in Malibu and Beverly Hills ultra-luxury, with $800M+ in career transaction volume.",
  },
  {
    name: "Elena Vasquez",
    title: "Principal Agent",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
    bio: "Former architect turned agent, Elena's design eye helps clients see a property's full potential.",
  },
  {
    name: "Sarah Mitchell",
    title: "Senior Listing Agent",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
    bio: "Dedicated to the mid-century and contemporary markets of Bel Air and the Hollywood Hills.",
  },
  {
    name: "David Park",
    title: "New Developments Lead",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
    bio: "Guides developer clients from site acquisition through sell-out with precision and strategy.",
  },
  {
    name: "Natalie Ross",
    title: "Client Relations Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
    bio: "The first call our clients make and the last voice they hear. Natalie makes the impossible routine.",
  },
];

const values = [
  { icon: Heart, title: "Client First", desc: "Every decision we make is filtered through one question: is this in our client's best interest?" },
  { icon: Globe, title: "Global Reach", desc: "Our network of international partners means your listing — or your search — has no borders." },
  { icon: Star, title: "Excellence", desc: "We hold every interaction, negotiation, and detail to the same standard we hold our listings." },
  { icon: Users, title: "Community", desc: "We're woven into the communities we serve — giving back through arts, education, and housing initiatives." },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative py-28 overflow-hidden bg-[#1B3A6B]">
          <div className="absolute inset-0 opacity-20">
            <Image
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=800&fit=crop"
              alt="Agency background"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <p className="text-[#8B5E3C] text-sm font-semibold tracking-[0.2em] uppercase mb-4">Our Story</p>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-tight tracking-tight mb-6">
                Built on Trust.<br />Driven by Results.
              </h1>
              <p className="text-white/70 text-lg leading-relaxed">
                Founded in 2009, Prestige Estates was born from a simple conviction: that the clients who seek the finest properties deserve the finest service. Today, we're California's most trusted luxury real estate agency.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <SectionHeading
                  eyebrow="The Prestige Story"
                  title="More Than a Transaction"
                  subtitle="We started as three agents with a shared belief — that real estate is fundamentally about people, not properties. Fifteen years later, that belief still drives every decision we make."
                />
                <p className="text-gray-500 mt-6 leading-relaxed">
                  Our team has grown to 40+ specialists, but our approach hasn't changed: we take the time to understand what a home truly means to you, then we work tirelessly to find it, secure it, or sell it on terms that move you forward.
                </p>
                <p className="text-gray-500 mt-4 leading-relaxed">
                  We've closed over 850 transactions representing more than $2.4 billion in value. Behind every number is a family that found their forever home, an investor who discovered the perfect asset, or a seller who got more than they ever expected.
                </p>
                <div className="mt-8">
                  <Button href="/contact" variant="primary" size="md">
                    Start a Conversation
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative h-64 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=700&fit=crop" alt="Agency office" fill className="object-cover" />
                </div>
                <div className="relative h-64 mt-8 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=600&h=700&fit=crop" alt="Team meeting" fill className="object-cover" />
                </div>
                <div className="relative h-48 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=600&h=500&fit=crop" alt="Property" fill className="object-cover" />
                </div>
                <div className="relative h-48 -mt-4 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=500&fit=crop" alt="Luxury home" fill className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="What We Stand For" title="Our Values" centered />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1B3A6B]/8 flex items-center justify-center mx-auto mb-4">
                    <v.icon size={22} className="text-[#1B3A6B]" />
                  </div>
                  <h3 className="font-bold text-[#1B3A6B] mb-2">{v.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section id="team" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SectionHeading eyebrow="Meet the Team" title="The Faces Behind the Firm" centered
              subtitle="Each of our agents brings deep market expertise and a personal commitment to your success." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {team.map((member, i) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group text-center"
                >
                  <div className="relative h-72 rounded-2xl overflow-hidden mb-5">
                    <Image src={member.image} alt={member.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2444]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <h3 className="font-bold text-[#1B3A6B] text-lg">{member.name}</h3>
                  <p className="text-[#8B5E3C] text-sm font-medium mb-2">{member.title}</p>
                  <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
