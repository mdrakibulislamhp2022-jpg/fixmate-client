import Link from "next/link";
import { FaXTwitter, FaFacebookF, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhone, FaLocationDot } from "react-icons/fa6";
import Logo from "@/components/Logo";
import { categories } from "@/lib/categories";
const socials = [
  { icon: FaXTwitter, label: "X", href: "https://x.com" },
  { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com" },
];
export default function Footer() {
  return (
    <footer className="bg-neutral text-neutral-content">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm opacity-80">
            Trusted technicians for your devices and home appliances. Track every repair and pay only after the job is done.
          </p>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-secondary hover:text-secondary-content"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link href="/" className="hover:text-secondary">Home</Link></li>
            <li><Link href="/services" className="hover:text-secondary">Services</Link></li>
            <li><Link href="/about" className="hover:text-secondary">How It Works</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Popular Categories</h3>
          <ul className="space-y-2 text-sm opacity-80">
            {categories.slice(0, 5).map((c) => (
              <li key={c}>
                <Link href={`/services?category=${encodeURIComponent(c)}`} className="hover:text-secondary">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-semibold text-white">Contact Us</h3>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-start gap-3"><FaEnvelope className="mt-1 shrink-0" /> support@fixmate.com</li>
            <li className="flex items-start gap-3"><FaPhone className="mt-1 shrink-0" /> +880 1700-000000</li>
            <li className="flex items-start gap-3"><FaLocationDot className="mt-1 shrink-0" /> House 12, Road 5, Dhanmondi, Dhaka 1209, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-sm opacity-70">
        &copy; {new Date().getFullYear()} FixMate. All rights reserved.
      </div>
    </footer>
  );
}
