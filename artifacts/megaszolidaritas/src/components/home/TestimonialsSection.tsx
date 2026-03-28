import { useLanguage } from "@/i18n/LanguageContext";

export function TestimonialsSection() {
  const { tr } = useLanguage();

  const testimonials = [
    {
      name: "Hugo Schulz",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&fit=crop&crop=face",
      text: tr.testimonials.t1,
    },
    {
      name: "Helene Buglioni",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&fit=crop&crop=face",
      text: tr.testimonials.t2,
    },
    {
      name: "Joakim Greger",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&fit=crop&crop=face",
      text: tr.testimonials.t3,
    },
    {
      name: "Antoni Gaetano",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&fit=crop&crop=face",
      text: tr.testimonials.t4,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">{tr.testimonials.title1}</span> {tr.testimonials.title2}
          </h2>
          <p className="text-gray-500 text-lg">{tr.testimonials.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 text-justify italic">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="font-bold text-gray-800">{t.name}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
