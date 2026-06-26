"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, CheckCircle2, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";

const contactDetails = [
  { icon: Phone, label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: Mail, label: "Email", value: "hello@prestigeestates.com", href: "mailto:hello@prestigeestates.com" },
  { icon: MapPin, label: "Office", value: "9460 Wilshire Blvd, Suite 400\nBeverly Hills, CA 90212", href: "#" },
  { icon: Clock, label: "Hours", value: "Mon–Fri: 9am – 7pm\nWeekends: 10am – 5pm", href: "#" },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "", message: "", interest: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setSubmitted(true);
  };

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => { const copy = { ...er }; delete copy[field]; return copy; });
  };

  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="relative py-24 bg-[#1B3A6B] overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <Image src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&h=600&fit=crop" alt="" fill className="object-cover" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <SectionHeading
                eyebrow="Get in Touch"
                title="Let's Start a Conversation"
                subtitle="Whether you're buying, selling, or just exploring — our team is here to guide you."
                light
              />
            </motion.div>
          </div>
        </section>

        <section className="py-20 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact details */}
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-[#1B3A6B]">Contact Information</h2>
                {contactDetails.map((d, i) => (
                  <motion.a
                    key={d.label}
                    href={d.href}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="flex gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#1B3A6B]/8 flex items-center justify-center shrink-0 group-hover:bg-[#8B5E3C] transition-colors duration-300">
                      <d.icon size={18} className="text-[#1B3A6B] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-0.5">{d.label}</div>
                      <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">{d.value}</div>
                    </div>
                  </motion.a>
                ))}

                <div className="mt-8 relative h-48 rounded-2xl overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=400&fit=crop" alt="Our office" fill className="object-cover" />
                  <div className="absolute inset-0 bg-[#1B3A6B]/40 flex items-end p-4">
                    <p className="text-white text-sm font-medium">Beverly Hills Office</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-16"
                    >
                      <CheckCircle2 size={56} className="mx-auto text-green-500 mb-4" />
                      <h3 className="text-2xl font-bold text-[#1B3A6B] mb-2">Message Sent!</h3>
                      <p className="text-gray-500">
                        Thank you for reaching out. One of our agents will be in touch within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} noValidate className="space-y-5">
                      <h2 className="text-xl font-bold text-[#1B3A6B] mb-1">Send Us a Message</h2>
                      <p className="text-sm text-gray-500 mb-6">Fill in the form below and a specialist will contact you shortly.</p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[
                          { name: "name", label: "Full Name *", type: "text", placeholder: "Jane Smith" },
                          { name: "email", label: "Email Address *", type: "email", placeholder: "jane@example.com" },
                          { name: "phone", label: "Phone Number", type: "tel", placeholder: "+1 (555) 000-0000" },
                        ].map((f) => (
                          <div key={f.name} className={f.name === "name" ? "sm:col-span-1" : ""}>
                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">{f.label}</label>
                            <input
                              type={f.type}
                              placeholder={f.placeholder}
                              value={form[f.name as keyof typeof form]}
                              onChange={set(f.name)}
                              className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none transition-colors ${
                                errors[f.name] ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-[#1B3A6B]"
                              }`}
                            />
                            {errors[f.name] && <p className="text-xs text-red-500 mt-1">{errors[f.name]}</p>}
                          </div>
                        ))}

                        <div>
                          <label className="block text-xs font-semibold text-gray-600 mb-1.5">I&apos;m interested in</label>
                          <select
                            value={form.interest}
                            onChange={set("interest")}
                            className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#1B3A6B] transition-colors appearance-none cursor-pointer text-gray-600"
                          >
                            <option value="">Select an option</option>
                            <option>Buying a property</option>
                            <option>Selling my property</option>
                            <option>Renting a property</option>
                            <option>Property valuation</option>
                            <option>General enquiry</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Subject</label>
                        <input
                          type="text"
                          placeholder="What can we help you with?"
                          value={form.subject}
                          onChange={set("subject")}
                          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-[#1B3A6B] transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">Message *</label>
                        <textarea
                          rows={5}
                          placeholder="Tell us about your requirements, timeline, budget, or any questions you have..."
                          value={form.message}
                          onChange={set("message")}
                          className={`w-full px-4 py-3 text-sm border rounded-xl focus:outline-none transition-colors resize-none ${
                            errors.message ? "border-red-300 focus:border-red-400" : "border-gray-200 focus:border-[#1B3A6B]"
                          }`}
                        />
                        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                      </div>

                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-2 bg-[#1B3A6B] hover:bg-[#0f2444] text-white font-semibold py-3.5 rounded-xl transition-colors"
                      >
                        <Send size={16} /> Send Message
                      </button>

                      <p className="text-xs text-gray-400 text-center">
                        By submitting, you agree to our Privacy Policy. We&apos;ll never share your details.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
