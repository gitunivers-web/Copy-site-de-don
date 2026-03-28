import { Gift, User, Share2 } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function HowToHelpSection() {
  const { tr } = useLanguage();

  const steps = [
    { icon: Gift, no: "01", title: tr.howToHelp.step1title, text: tr.howToHelp.step1text },
    { icon: User, no: "02", title: tr.howToHelp.step2title, text: tr.howToHelp.step2text },
    { icon: Share2, no: "03", title: tr.howToHelp.step3title, text: tr.howToHelp.step3text },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=700&q=80&fit=crop"
              alt="Aide humanitaire"
              className="w-full rounded-lg shadow-lg object-cover"
              style={{ height: "460px" }}
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              <span className="text-orange-500">{tr.howToHelp.title1}</span>{tr.howToHelp.title2}
            </h2>
            <p className="text-gray-600 mb-8">{tr.howToHelp.intro}</p>

            <div className="flex flex-col gap-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.no} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-orange-500 font-bold text-sm">{step.no}</span>
                        <h3 className="font-bold text-gray-800">{step.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
