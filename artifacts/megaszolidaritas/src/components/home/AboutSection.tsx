import { useLanguage } from "@/i18n/LanguageContext";

export function AboutSection() {
  const { tr } = useLanguage();

  return (
    <section
      className="py-16"
      style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="text-gray-200">
            <h2 className="text-3xl font-bold mb-6 text-white">
              <span className="text-orange-400">MEGA SZOLIDARITÁS</span>
            </h2>
            <p className="text-justify leading-relaxed mb-4">{tr.about.p1}</p>
            <p className="text-justify leading-relaxed mb-4">{tr.about.p2}</p>
            <p className="text-justify leading-relaxed">{tr.about.p3}</p>
          </div>

          <div className="relative group cursor-pointer">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&q=80&fit=crop"
              alt="Notre mission"
              className="w-full rounded-lg shadow-xl object-cover"
              style={{ height: "360px" }}
            />
            <div className="absolute inset-0 bg-black/40 rounded-lg flex items-center justify-center group-hover:bg-black/50 transition-colors">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center group-hover:bg-orange-600 transition-colors shadow-lg">
                <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
