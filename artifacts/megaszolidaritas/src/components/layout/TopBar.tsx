import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import { languages } from "@/i18n/translations";

export function TopBar() {
  const { lang, setLang, tr } = useLanguage();
  const [open, setOpen] = useState(false);
  const current = languages.find((l) => l.code === lang)!;

  return (
    <div className="bg-[#131313] text-white text-sm py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span>
            {tr.topbarWelcome} <strong>MEGA SZOLIDARITÁS</strong>
          </span>
          <a
            href="mailto:contact@megaszolidaritas.org"
            className="flex items-center gap-1 hover:text-orange-400 transition-colors"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            contact@megaszolidaritas.org
          </a>
        </div>

        {/* Language selector */}
        <div className="relative">
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors px-2 py-1 rounded border border-gray-600 hover:border-gray-400"
          >
            <span>{current.flag}</span>
            <span>{current.label}</span>
            <svg className="w-3 h-3 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {open && (
            <div className="absolute right-0 top-full mt-1 z-[100] bg-[#222] border border-gray-600 rounded shadow-xl min-w-[160px]">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => { setLang(l.code); setOpen(false); }}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 text-sm hover:bg-orange-500 hover:text-white transition-colors ${
                    l.code === lang ? "text-orange-400 font-semibold" : "text-gray-300"
                  }`}
                >
                  <span>{l.flag}</span>
                  <span>{l.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
