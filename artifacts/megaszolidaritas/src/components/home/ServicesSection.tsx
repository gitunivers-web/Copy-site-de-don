import { Link } from "wouter";
import { User, Gift, Megaphone } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function ServicesSection() {
  const { tr } = useLanguage();

  const services = [
    { icon: User, subtitle: tr.services.item1sub, title: tr.services.item1title },
    { icon: Gift, subtitle: tr.services.item2sub, title: tr.services.item2title },
    { icon: Megaphone, subtitle: tr.services.item3sub, title: tr.services.item3title },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">{tr.services.title1}</span> {tr.services.title2}
          </h2>
          <p className="text-gray-500 text-lg">{tr.services.subtitle1}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div key={idx} className="text-center group">
                <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-500 transition-colors">
                  <Icon className="w-9 h-9 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <p className="text-sm font-semibold text-orange-500 uppercase tracking-wider mb-2">{service.subtitle}</p>
                <h3 className="text-lg font-semibold text-gray-800">{service.title}</h3>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link href="/presentation">
            <span className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide">
              {tr.services.learnMore}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
