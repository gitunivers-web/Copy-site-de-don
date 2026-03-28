import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { tr } = useLanguage();

  const navItems = [
    { label: tr.nav.home, href: "/" },
    { label: tr.nav.presentation, href: "/presentation" },
    { label: tr.nav.actions, href: "/nos-actions" },
    { label: tr.nav.getDonation, href: "/obtenir-un-don" },
    { label: tr.nav.testimonials, href: "/temoignages" },
    { label: tr.nav.contact, href: "/contact" },
  ];

  return (
    <div className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="font-bold text-lg text-gray-800">MEGA SZOLIDARITÁS</span>
            </div>
          </Link>

          {/* Desktop menu */}
          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span
                    className={`block px-3 py-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer hover:text-orange-500 ${
                      location === item.href
                        ? "text-orange-500 border-b-2 border-orange-500"
                        : "text-gray-700"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-orange-500"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-gray-200 pb-4">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <span
                  className={`block px-4 py-3 text-sm font-semibold cursor-pointer hover:bg-orange-50 hover:text-orange-500 ${
                    location === item.href ? "text-orange-500 bg-orange-50" : "text-gray-700"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
