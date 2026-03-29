import { Link } from "wouter";
import { useLanguage } from "@/i18n/LanguageContext";

const testimonials = [
  {
    name: "Hugo Schulz",
    country: "Allemand",
    year: "2012",
    amount: "30.000 EUR",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Hugo Schulz, de nationalité allemande. J'ai connu cette fondation en 2012 lorsque j'avais des problèmes financiers avec ma banque, j'avais des dettes et j'étais interdit bancaire. Cette fondation m'a soutenu et m'a aidé avec un fonds de 30.000 EUR gratuit sans me demander de remboursement. Depuis ce jour, je soutiens cette fondation et je les remercie pour leur bienfait.",
  },
  {
    name: "Helene Buglioni",
    country: "Italienne",
    year: "2018",
    amount: "Soin médical",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&fit=crop&crop=face",
    text: "Je suis HELENE BUGLIONI de nationalité italienne. Cette fondation m'a aidé lorsque j'avais le cancer de l'utérus en 2018 et je devais être opérée alors que je n'avais pas les moyens financiers pour le faire. Mais un ami m'a parlé d'eux et j'ai fait ma demande sans aucun espoir qu'elle puisse m'aider, mais après un mois j'ai eu leur soutien financier et grâce à eux je vais bien, raison pour laquelle je témoigne ma gratitude et je souhaite longue vie à la fondation.",
  },
  {
    name: "Joakim Greger",
    country: "Suédois",
    year: "2018",
    amount: "150.000 EUR",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Joakim Greger de nationalité suédoise, opérateur économique. Un ami m'a parlé de cette fondation lorsque j'avais des problèmes d'impôts. Ma maison était presque saisie, mon entreprise ne fonctionnait plus, mais en demandant leur aide, j'ai reçu un montant de 150.000 EUR gratuitement sans remboursement et je peux vous assurer que depuis 2018, mon entreprise fonctionne à nouveau et je suis devenu membre donateur VIP de cette fondation.",
  },
  {
    name: "Antoni Gaetano",
    country: "Italien",
    year: "2019",
    amount: "Aide professionnelle",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&fit=crop&crop=face",
    text: "Je suis Antoni Gaetano de nationalité italienne, j'étais licencié au travail lorsque j'ai connu cette fondation sur l'internet, mais avec des doutes, j'ai contacté cette fondation pour avoir de l'aide et quelques semaines plus tard, j'ai eu un soutien important et aujourd'hui j'ai mon propre salon de beauté et je suis à nouveau heureux avec ma famille.",
  },
  {
    name: "Marie Dupont",
    country: "Française",
    year: "2020",
    amount: "15.000 EUR",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&fit=crop&crop=face",
    text: "Suite à un divorce difficile et des difficultés financières importantes, j'ai sollicité l'aide de MEGA SZOLIDARITÁS. Grâce à leur soutien, j'ai pu payer mes dettes et repartir de zéro. Je recommande vivement cette fondation à toute personne dans le besoin. Leur professionnalisme et leur humanité m'ont profondément touchée.",
  },
  {
    name: "Carlos Mendez",
    country: "Espagnol",
    year: "2021",
    amount: "45.000 EUR",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&q=80&fit=crop&crop=face",
    text: "Mon entreprise était au bord de la faillite et je n'avais plus aucun recours. C'est un ami qui m'a parlé de cette fondation. J'étais très sceptique au départ, mais après avoir reçu le soutien financier promis, j'ai pu redresser mon activité. Aujourd'hui, je suis moi-même donateur pour aider d'autres personnes comme moi.",
  },
];

export default function Temoignages() {
  const { tr } = useLanguage();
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
          <h1 className="text-4xl font-bold mb-3">{tr.pageHeaders.testimonials}</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">{tr.pageHeaders.home}</span></Link>
            {" > "} {tr.pageHeaders.testimonials}
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Ce que disent <span className="text-orange-500">nos bénéficiaires</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Des centaines de personnes ont bénéficié de notre aide à travers le monde. Voici quelques-uns de leurs témoignages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-gray-50 rounded-lg p-6 border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all"
                data-testid={`card-testimonial-${idx}`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-gray-800">{t.name}</h3>
                    <p className="text-sm text-orange-500">{t.country}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">
                        {t.year}
                      </span>
                      <span className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded font-medium">
                        {t.amount}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="relative">
                  <svg className="w-8 h-8 text-orange-100 absolute -top-1 -left-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-sm text-gray-600 leading-relaxed pl-4 italic">{t.text}</p>
                </div>
                <div className="flex gap-1 mt-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
