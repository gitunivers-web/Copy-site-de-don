import { Link } from "wouter";
import { Check, Download } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Presentation() {
  const { tr } = useLanguage();
  const p = tr.presentationPage;

  const missionItems = [p.mission1, p.mission2, p.mission3, p.mission4, p.mission5, p.mission6];
  const values = [
    { title: p.val1title, text: p.val1text, icon: "🤝" },
    { title: p.val2title, text: p.val2text, icon: "🔍" },
    { title: p.val3title, text: p.val3text, icon: "❤️" },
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
          <h1 className="text-4xl font-bold mb-3">{tr.pageHeaders.presentation}</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">{tr.pageHeaders.home}</span></Link>
            {" > "} {tr.pageHeaders.presentation}
          </p>
        </div>
      </div>

      {/* Who we are */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                <span className="text-orange-500">{p.whoTitle}</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">{p.p1}</p>
              <p className="text-gray-600 leading-relaxed mb-4">{p.p2}</p>
              <p className="text-gray-600 leading-relaxed mb-4">{p.p3}</p>
              <p className="text-gray-600 leading-relaxed">{p.p4}</p>

              <div className="mt-8 p-5 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
                  <Download className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{p.downloadTitle}</h3>
                  <p className="text-sm text-gray-500">{p.downloadSubtitle}</p>
                </div>
                <a
                  href="#"
                  className="ml-auto bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded transition-colors"
                >
                  {p.downloadBtn}
                </a>
              </div>
            </div>

            <div>
              <img
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=700&q=80&fit=crop"
                alt="Notre équipe en action"
                className="w-full rounded-lg shadow-lg object-cover mb-6"
                style={{ height: "300px" }}
              />

              <div className="bg-orange-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-800 text-lg mb-4">{p.missionTitle}</h3>
                <div className="flex flex-col gap-3">
                  {missionItems.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              <span className="text-orange-500">{p.valuesTitle}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 shadow-md text-center">
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
