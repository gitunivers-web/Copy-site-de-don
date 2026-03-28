import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";

export function DonationCTASection() {
  const { tr } = useLanguage();

  return (
    <section
      className="py-20 relative"
      style={{
        backgroundImage: "url(https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1400&q=80&fit=crop)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-orange-400">{tr.donationCta.title1}</span> {tr.donationCta.title2}
          </h2>
          <p className="text-gray-200 leading-relaxed mb-4">{tr.donationCta.p1}</p>
          <p className="text-gray-200 leading-relaxed mb-8">{tr.donationCta.p2}</p>
          <div className="flex flex-wrap gap-4">
            <Link href="/obtenir-un-don">
              <span className="inline-block bg-white text-gray-800 hover:bg-gray-100 font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide">
                {tr.donationCta.btn1}
              </span>
            </Link>
            <Link href="/obtenir-un-don">
              <span className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide">
                {tr.donationCta.btn2}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
