import { Link } from "wouter";

export function DonationCTASection() {
  return (
    <section
      className="py-20 relative"
      style={{
        backgroundImage: "url(https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1400&q=80&fit=crop)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold text-white mb-4">
            <span className="text-orange-400">La fondation</span> collecte des dons
          </h2>
          <p className="text-gray-200 leading-relaxed mb-4">
            La fondation collecte des dons en nature et en numéraire auprès des donateurs volontaires partout dans le monde pour les distribuer en retour aux personnes physiques en situation difficile en vue de leur venir en aide.
          </p>
          <p className="text-gray-200 leading-relaxed mb-8">
            La meilleure manière de remercier notre fondation est d'utiliser consciemment le don perçu dans un but lucratif et légal pour en retour devenir aussi membre donateur de notre fondation, dans l'objectif d'aider également d'autres personnes en situation difficile pour promouvoir la solidarité mutuelle.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/obtenir-un-don">
              <span
                data-testid="button-devenir-donateur"
                className="inline-block bg-white text-gray-800 hover:bg-gray-100 font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide"
              >
                Devenir donateur
              </span>
            </Link>
            <Link href="/obtenir-un-don">
              <span
                data-testid="button-obtenir-don"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded transition-colors cursor-pointer text-sm uppercase tracking-wide"
              >
                Obtenir un don gratuit
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
