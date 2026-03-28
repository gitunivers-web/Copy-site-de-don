import { Check } from "lucide-react";

const advantages = [
  "Aide financière gratuite sans remboursement",
  "Soutien à toute personne en situation difficile",
  "Réseau international de donateurs et volontaires",
  "Accompagnement personnalisé selon vos besoins",
  "Transparence totale sur l'utilisation des fonds",
  "Actions d'urgence disponibles 24h/24",
];

export function AdvantagesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              <span className="text-orange-500">LES AVANTAGES</span>
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              MEGA SZOLIDARITÁS vous offre un accompagnement complet et des avantages uniques pour tous ceux qui font appel à nos services ou qui souhaitent s'engager à nos côtés.
            </p>
            <div className="grid grid-cols-1 gap-3">
              {advantages.map((adv, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-gray-700 text-sm">{adv}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <p className="text-4xl font-bold text-orange-500 mb-2">150K</p>
              <p className="text-sm text-gray-600 font-medium">Euros maximum de don gratuit</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <p className="text-4xl font-bold text-gray-800 mb-2">500+</p>
              <p className="text-sm text-gray-600 font-medium">Bénéficiaires aidés</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <p className="text-4xl font-bold text-gray-800 mb-2">20+</p>
              <p className="text-sm text-gray-600 font-medium">Pays couverts</p>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-lg">
              <p className="text-4xl font-bold text-orange-500 mb-2">100%</p>
              <p className="text-sm text-gray-600 font-medium">Gratuit, sans remboursement</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
