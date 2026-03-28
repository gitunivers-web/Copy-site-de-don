import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";

export function CTABanner() {
  const { tr } = useLanguage();
  return (
    <section className="py-12 bg-orange-500">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <h3 className="text-2xl font-bold text-white text-center md:text-left">
            {tr.cta.text}
          </h3>
          <Link href="/contact">
            <span className="inline-block bg-white text-orange-500 hover:bg-gray-100 font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide whitespace-nowrap">
              {tr.cta.btn}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
