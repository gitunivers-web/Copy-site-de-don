import { Link } from "wouter";
import { Check, Download } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function Presentation() {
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
                <span className="text-orange-500">Qui sommes nous ?</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                MEGA SZOLIDARITÁS est une organisation caritative internationale qui œuvre pour la solidarité entre les peuples. Fondée par des volontaires engagés, notre association collecte et distribue des aides financières et matérielles aux personnes en situation difficile partout dans le monde.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bénévoles comme partenaires, entreprises et donateurs, adultes comme enfants dès le plus jeune âge, tout le monde est invité à passer à l'action, à s'émanciper, à vivre la solidarité jour après jour.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Issu du peuple, animé par lui, MEGA SZOLIDARITÁS promeut une relation d'égal à égal véritablement unique et un accueil inconditionnel. Présent partout, au bout de la rue comme au bout du monde avec son réseau de partenaires, elle valorise systématiquement l'initiative comme mode d'action.
              </p>
              <p className="text-gray-600 leading-relaxed">
                L'association est profondément décentralisée et chacun peut ainsi agir : actions d'urgence, actions dans la durée, accompagnement global, sur les plans matériel, alimentaire, médical, moral, juridique, de la formation, de l'insertion sociale et professionnelle, ainsi que de l'accès au droit, à la culture et aux loisirs, au numérique, etc.
              </p>

              <div className="mt-8 p-5 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded flex items-center justify-center flex-shrink-0">
                  <Download className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Télécharger nos Brochures</h3>
                  <p className="text-sm text-gray-500">Documentation complète sur notre organisation</p>
                </div>
                <a
                  href="#"
                  className="ml-auto bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded transition-colors"
                >
                  Télécharger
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
                <h3 className="font-bold text-gray-800 text-lg mb-4">Notre mission</h3>
                <div className="flex flex-col gap-3">
                  {[
                    "Aide financière gratuite sans remboursement jusqu'à 150.000 EUR",
                    "Soutien alimentaire et matériel aux personnes démunies",
                    "Accompagnement médical et psychologique",
                    "Insertion sociale et professionnelle",
                    "Actions d'urgence en cas de catastrophe",
                    "Promotion de la solidarité internationale",
                  ].map((item, idx) => (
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
              <span className="text-orange-500">Nos</span> Valeurs
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Solidarité",
                text: "Nous croyons en la force du collectif. Ensemble, nous pouvons surmonter toutes les difficultés et construire un monde plus juste pour tous.",
                icon: "🤝",
              },
              {
                title: "Transparence",
                text: "Chaque euro que vous nous confiez est utilisé de manière responsable et transparente. Nous publions régulièrement nos comptes et nos bilans.",
                icon: "🔍",
              },
              {
                title: "Humanité",
                text: "Nous respectons la dignité de chaque être humain, sans distinction de race, de religion ou de nationalité. Chaque vie a de la valeur.",
                icon: "❤️",
              },
            ].map((value, idx) => (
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
