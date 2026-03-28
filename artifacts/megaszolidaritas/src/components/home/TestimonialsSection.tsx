const testimonials = [
  {
    name: "Hugo Schulz",
    country: "Allemand",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Hugo Schulz, de nationalité allemande. J'ai connu cette fondation en 2012 lorsque j'avais des problemes financiers avec ma banque, j'avais des dettes et j'etais interdit bancaire. Cette fondation m'a soutenu et m'a aidé avec un fonds de 30.000 EUR gratuit sans me demander de remboursement. Depuis ce jour, je soutiens cette fondation et je les remercie pour leur bienfait.",
  },
  {
    name: "Helene Buglioni",
    country: "Italienne",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&fit=crop&crop=face",
    text: "Je suis HELENE BUGLIONI de nationalité italienne. Cette fondation m'a aidé lorsque j'avais le cancer de l'utérus en 2018 et je devais être opérée alors que je n'avais pas les moyens financiers pour le faire. Mais un ami m'a parlé d'eux et j'ai fait ma demande sans aucun espoir qu'elle peut m'aider, mais après un mois j'ai eu leur soutien financier et grâce à eux je vais bien.",
  },
  {
    name: "Joakim Greger",
    country: "Suédois",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Joakim Greger de nationalité suédoise, opérateur économique. Un ami m'a parlé de cette fondation lorsque j'avais des problèmes d'impôts. Ma maison était presque saisie, mon entreprise ne fonctionnait plus, mais en demandant leur aide, j'ai reçu un montant de 150.000 EUR gratuitement sans remboursement et depuis 2018, mon entreprise refonctionne à nouveau.",
  },
  {
    name: "Antoni Gaetano",
    country: "Italien",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Antoni Gaetano de nationalité italienne, j'étais licencié au travail lorsque j'ai connu cette fondation sur l'internet, mais avec des doutes, j'ai contacté cette fondation pour avoir de l'aide et quelques semaines plus tard, j'ai eu un soutien important et aujourd'hui j'ai mon propre salon de beauté et je suis à nouveau heureux avec ma famille.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            <span className="text-orange-500">Témoignages</span> de nos bénéficiaires
          </h2>
          <p className="text-gray-500 text-lg">
            Ils ont bénéficié de notre aide et témoignent de leur gratitude
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow"
              data-testid={`card-testimonial-${idx}`}
            >
              <div className="flex items-start gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="text-sm text-gray-600 leading-relaxed mb-4 text-justify italic">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="font-bold text-gray-800">{t.name}</p>
                    <p className="text-sm text-orange-500">{t.country}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
