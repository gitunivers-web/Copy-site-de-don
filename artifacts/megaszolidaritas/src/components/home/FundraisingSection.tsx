import { Link } from "wouter";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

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
  const { tr } = useLanguage();

  const campaigns = [
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop",
      title: tr.fundraising.campaign1title,
      text: tr.fundraising.campaign1text,
      collected: "€ 2.580,00",
      percent: 53,
    },
    {
      image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80&fit=crop",
      title: tr.fundraising.campaign2title,
      text: tr.fundraising.campaign2text,
      collected: "€ 26.812,00",
      percent: 72,
    },
    {
      image: "https://images.unsplash.com/photo-1547496502-affa22d38842?w=600&q=80&fit=crop",
      title: tr.fundraising.campaign3title,
      text: tr.fundraising.campaign3text,
      collected: "€ 8.340,00",
      percent: 32,
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">{tr.fundraising.title1}</span> {tr.fundraising.title2}
          </h2>
          <p className="text-gray-500 text-lg">{tr.fundraising.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((campaign, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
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
                <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-3">{campaign.text}</p>
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-bold text-gray-800">
                      {campaign.collected} <span className="text-gray-500 font-normal">{tr.fundraising.collected}</span>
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
