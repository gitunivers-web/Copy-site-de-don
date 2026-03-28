import { Check } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function AdvantagesSection() {
  const { tr } = useLanguage();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              <span className="text-orange-500">{tr.advantages.title}</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">{tr.advantages.intro}</p>
            <div className="grid grid-cols-1 gap-3">
              {tr.advantages.items.map((adv, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">{adv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <p className="text-4xl font-bold text-orange-500 mb-2">150K</p>
              <p className="text-sm text-gray-600 font-medium">{tr.advantages.stat1label}</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <p className="text-4xl font-bold text-gray-800 mb-2">500+</p>
              <p className="text-sm text-gray-600 font-medium">{tr.advantages.stat2label}</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <p className="text-4xl font-bold text-gray-800 mb-2">20+</p>
              <p className="text-sm text-gray-600 font-medium">{tr.advantages.stat3label}</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <p className="text-4xl font-bold text-orange-500 mb-2">100%</p>
              <p className="text-sm text-gray-600 font-medium">{tr.advantages.stat4label}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
