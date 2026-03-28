import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";

const campaigns = [
  {
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop",
    title: "Un véhicule aménagé pour Jules",
    text: "J'organise cette cagnotte pour améliorer notre quotidien et celui de notre fils Jules par le biais de l'achat d'un véhicule aménagé et d'un fauteuil roulant. C'est un achat qui devient indispensable à notre quotidien. Merci pour votre assistance.",
    collected: "€ 2.580,00",
    percent: 53,
  },
  {
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80&fit=crop",
    title: "Les Sinistres de Lombok",
    text: "L'Indonésie, un archipel de 17 000 îles et îlots, se trouve sur la ceinture de feu du Pacifique, une zone de forte activité sismique. Environ 400 000 personnes se retrouvent déplacées dans des campements temporaires avec très peu de vivres et de médicaments.",
    collected: "€ 26.812,00",
    percent: 72,
  },
  {
    image: "https://images.unsplash.com/photo-1547496502-affa22d38842?w=600&q=80&fit=crop",
    title: "Aide aux réfugiés climatiques",
    text: "Face aux bouleversements climatiques qui affectent des millions de personnes, notre fondation s'engage à apporter une aide concrète aux familles déplacées qui ont tout perdu. Chaque euro compte pour reconstruire des vies.",
    collected: "€ 8.340,00",
    percent: 32,
  },
];

function ProgressBar({ percent }: { percent: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(percent), 200);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percent]);

  return (
    <div ref={ref} className="h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full bg-orange-500 rounded-full transition-all duration-1500 ease-out"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}

export function FundraisingSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">Nous avons besoin</span> de votre aide
          </h2>
          <p className="text-gray-500 text-lg">
            Vous pouvez ainsi vous engager à nos côtés de manière concrète et soutenir notre association
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((campaign, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              data-testid={`card-campaign-${idx}`}
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <Link href="/obtenir-un-don">
                  <p className="font-bold text-gray-800 text-base mb-2 hover:text-orange-500 cursor-pointer transition-colors">
                    {campaign.title}
                  </p>
                </Link>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">
                  {campaign.text}
                </p>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-bold text-gray-800">
                      {campaign.collected} <span className="text-gray-500 font-normal">Collectés</span>
                    </span>
                    <span className="font-bold text-orange-500">{campaign.percent}%</span>
                  </div>
                  <ProgressBar percent={campaign.percent} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
