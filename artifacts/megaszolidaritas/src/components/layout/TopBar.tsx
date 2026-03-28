export function TopBar() {
  return (
    <div className="bg-[#131313] text-white text-sm py-2">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span>
            Bienvenue à <strong>MEGA SZOLIDARITÁS</strong>
          </span>
          <a href="mailto:contact@megaszolidaritas.org" className="flex items-center gap-1 hover:text-orange-400 transition-colors">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            contact@megaszolidaritas.org
          </a>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-400">🌐 Français</span>
        </div>
      </div>
    </div>
  );
}
