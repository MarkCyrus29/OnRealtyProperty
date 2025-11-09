import Link from "next/link";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { href: "/information", label: "Information" },
    { href: "/online-payment", label: "Online Payment" },
    { href: "/privacy", label: "Privacy" },
  ];

  return (
    <footer id="footer" className="bg-slate-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-linear-to-br from-emerald-600 to-teal-700 p-2 rounded-lg">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span>OnRealtyProperty</span>
            </Link>
            <p className="text-slate-400">
              Modern property payment management for the digital age.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-white!">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-emerald-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-white!">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="w-4 h-4" />
                <span>support@onrealty.com</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Phone className="w-4 h-4" />
                <span>1-800-REALTY-1</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>-------</span>
              </li>
            </ul>
          </div>

          {/* Support Hours */}
          <div>
            <h3 className="mb-4 text-white!">Support Hours</h3>
            <ul className="space-y-2 text-slate-400">
              <li>Monday - Friday: ----</li>
              <li>Saturday: -----</li>
              <li>Sunday: -----</li>
              {/* <li className="text-emerald-400 mt-3">24/7 Emergency Line</li> */}
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; 2025 OnRealtyProperty. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
