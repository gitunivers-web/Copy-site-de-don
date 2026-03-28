import { Link } from "wouter";
import { Facebook, Twitter, MapPin, Mail, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <span className="font-bold text-white text-lg">MEGA SZOLIDARITÁS</span>
            </div>
            <p className="text-sm leading-relaxed mb-3">
              S'engager, c'est s'inscrire ensemble dans l'action, jour après jour pour construire ensemble un monde plus juste et plus solidaire.
            </p>
            <p className="text-sm leading-relaxed mb-4">
              Suivez nous sur les réseaux sociaux et soutenez nos actions. Devenez notre donateur privilégié.
            </p>
            <Link href="/presentation">
              <span className="flex items-center gap-1 text-orange-400 hover:text-orange-300 text-sm cursor-pointer transition-colors">
                <ArrowRight className="w-4 h-4" />
                En savoir plus
              </span>
            </Link>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6 border-b border-gray-600 pb-2">
              NOS LIENS
            </h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col gap-2">
                {[
                  { label: "Accueil", href: "/" },
                  { label: "Qui sommes nous ?", href: "/presentation" },
                  { label: "Nos actions", href: "/nos-actions" },
                  { label: "Agir avec nous", href: "/contact" },
                ].map((link) => (
                  <Link key={link.href} href={link.href}>
                    <span className="text-sm text-gray-400 hover:text-orange-400 cursor-pointer transition-colors flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Témoignages", href: "/temoignages" },
                  { label: "Nous contacter", href: "/contact" },
                  { label: "Devenir donateur", href: "/obtenir-un-don" },
                  { label: "Obtenir un don", href: "/obtenir-un-don" },
                ].map((link) => (
                  <Link key={link.href + link.label} href={link.href}>
                    <span className="text-sm text-gray-400 hover:text-orange-400 cursor-pointer transition-colors flex items-center gap-1">
                      <ArrowRight className="w-3 h-3" />
                      {link.label}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-6 border-b border-gray-600 pb-2">
              NOTRE ADRESSE
            </h4>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">Via Varrone, 27, 03043 Cassino FR, Italia</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:contact@megaszolidaritas.org" className="text-sm hover:text-orange-400 transition-colors">
                  contact@megaszolidaritas.org
                </a>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 bg-blue-600 rounded flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 bg-sky-500 rounded flex items-center justify-center text-white hover:bg-sky-600 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} MEGA SZOLIDARITÁS — Tous droits réservés
        </div>
      </div>
    </footer>
  );
}
