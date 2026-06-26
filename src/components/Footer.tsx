import Link from "next/link";
import { Share2, Globe, Users, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/about#team" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
  ],
  Properties: [
    { label: "All Listings", href: "/properties" },
    { label: "For Sale", href: "/properties?status=for-sale" },
    { label: "For Rent", href: "/properties?status=for-rent" },
    { label: "New Developments", href: "#" },
  ],
  Services: [
    { label: "Buying", href: "#" },
    { label: "Selling", href: "#" },
    { label: "Property Management", href: "#" },
    { label: "Valuations", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0f2444] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#8B5E3C] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-white" stroke="currentColor" strokeWidth={2}>
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight">
                Prestige<span className="text-[#8B5E3C]">Estates</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              California's premier luxury real estate agency. We match exceptional people with extraordinary properties.
            </p>

            {/* Contact */}
            <div className="space-y-2.5 text-sm text-white/60">
              <a href="tel:+15551234567" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Phone size={14} />
                +1 (555) 123-4567
              </a>
              <a href="mailto:hello@prestigeestates.com" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Mail size={14} />
                hello@prestigeestates.com
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                <span>9460 Wilshire Blvd, Suite 400<br />Beverly Hills, CA 90212</span>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-6">
              {[Share2, Globe, Users].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#8B5E3C] transition-colors duration-200"
                  aria-label="Social link"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-white/40 mb-5">{group}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-white/60 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h4 className="font-semibold mb-1">Stay in the know</h4>
              <p className="text-sm text-white/50">New listings, market insights, and exclusive previews.</p>
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 w-full md:w-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 md:w-72 px-4 py-2.5 rounded-xl bg-white/10 border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#8B5E3C] transition-colors"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#8B5E3C] hover:bg-[#6b4828] text-white text-sm font-semibold rounded-xl transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Prestige Estates. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#" className="hover:text-white/60 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/60 transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-white/60 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
