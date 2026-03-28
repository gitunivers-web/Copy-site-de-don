import { Facebook, Twitter } from "lucide-react";

const team = [
  {
    name: "Susanne Klatten",
    position: "Allemande",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Van Haeften Sophie",
    position: "Hollandaise",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Maria Giovanna Barilla",
    position: "Italienne",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Ghermezian Pierre",
    position: "Canadien",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Christopher Johnson",
    position: "Américain",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&q=80&fit=crop&crop=face",
  },
];

export function TeamSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">Notre</span> Équipe
          </h2>
          <p className="text-gray-500 text-lg">
            Des volontaires dévoués qui œuvrent chaque jour pour la solidarité
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="text-center group"
              style={{ width: "160px" }}
              data-testid={`card-team-${idx}`}
            >
              <div className="relative mb-3 mx-auto w-32 h-32 rounded-full overflow-hidden shadow-md">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/70 transition-colors duration-300 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <a href="#" className="text-white hover:text-blue-200 transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a href="#" className="text-white hover:text-sky-200 transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 text-sm">{member.name}</h3>
              <p className="text-xs text-orange-500">{member.position}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
