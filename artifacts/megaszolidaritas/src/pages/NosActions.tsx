import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";

const images = [
  "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=700&q=80&fit=crop",
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&q=80&fit=crop",
  "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=700&q=80&fit=crop",
  "https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=700&q=80&fit=crop",
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=700&q=80&fit=crop",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80&fit=crop",
];

export default function NosActions() {
  const { tr } = useLanguage();
  const na = tr.nosActionsPage;

  const actions = [
    { image: images[0], title: na.a1title, text: na.a1text, category: na.a1cat },
    { image: images[1], title: na.a2title, text: na.a2text, category: na.a2cat },
    { image: images[2], title: na.a3title, text: na.a3text, category: na.a3cat },
    { image: images[3], title: na.a4title, text: na.a4text, category: na.a4cat },
    { image: images[4], title: na.a5title, text: na.a5text, category: na.a5cat },
    { image: images[5], title: na.a6title, text: na.a6text, category: na.a6cat },
  ];

  const stats = [
    { value: "500+", label: na.stat1label },
    { value: "20+", label: na.stat2label },
    { value: "150K€", label: na.stat3label },
    { value: "100%", label: na.stat4label },
  ];

  return (
    <>
      {/* Page Header */}
      <div
        className="py-20 relative text-white text-center"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=1400&q=80&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative">
          <h1 className="text-4xl font-bold mb-3">{tr.pageHeaders.actions}</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">{tr.pageHeaders.home}</span></Link>
            {" > "} {tr.pageHeaders.actions}
          </p>
        </div>
      </div>

      {/* Actions grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              <span className="text-orange-500">{na.sectionTitle1}</span> {na.sectionTitle2}
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">{na.sectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {actions.map((action, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
                data-testid={`card-action-${idx}`}
              >
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={action.image}
                    alt={action.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-orange-500 text-white text-xs px-3 py-1 rounded-full font-semibold">
                      {action.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-orange-500 transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{action.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, idx) => (
              <div key={idx} data-testid={`stat-${idx}`}>
                <p className="text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-orange-100 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
