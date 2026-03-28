import { useState, useEffect } from "react";
import { Link } from "wouter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const { tr } = useLanguage();

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=1400&q=80&fit=crop",
      heading: [tr.hero.slide1heading1, tr.hero.slide1heading2],
      text: tr.hero.slide1text,
      btnLabel: tr.hero.slide1btn,
      btnHref: "/obtenir-un-don",
    },
    {
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1400&q=80&fit=crop",
      heading: [tr.hero.slide2heading1, tr.hero.slide2heading2],
      text: tr.hero.slide2text,
      btnLabel: tr.hero.slide2btn,
      btnHref: "/contact",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => goNext(), 6000);
    return () => clearInterval(timer);
  }, [current]);

  const goNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c + 1) % slides.length);
      setAnimating(false);
    }, 300);
  };

  const goPrev = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setCurrent((c) => (c - 1 + slides.length) % slides.length);
      setAnimating(false);
    }, 300);
  };

  const slide = slides[current];

  return (
    <div className="relative overflow-hidden" style={{ height: "520px" }}>
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${animating ? "opacity-0" : "opacity-100"}`}
        style={{ backgroundImage: `url(${slide.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative h-full flex items-center justify-center text-center text-white px-4">
        <div className={`transition-all duration-500 ${animating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            <span className="text-orange-400">{slide.heading[0]}</span>
            {slide.heading[1]}
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-xl mx-auto text-gray-200">{slide.text}</p>
          <Link href={slide.btnHref}>
            <span className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide">
              {slide.btnLabel}
            </span>
          </Link>
        </div>
      </div>

      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all ${i === current ? "bg-orange-500 w-6" : "bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  );
}
