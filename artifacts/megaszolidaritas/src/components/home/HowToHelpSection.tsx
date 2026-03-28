import { Link } from "wouter";
import { Gift, User, Share2 } from "lucide-react";

const steps = [
  {
    icon: Gift,
    no: "01",
    title: "Envoyer un don",
    text: "Vous souhaitez nous aider, apporter une touche à notre action sociale sur le terrain, faite nous parvenir vos dons quelque soit la nature.",
  },
  {
    icon: User,
    no: "02",
    title: "Devenir volontaire",
    text: "Tout le monde peut s'engager auprès de notre organisation. En effet, devenir volontaire est accessible à tous, indépendamment de l'âge, de la nationalité, du sexe, de la condition physique ou sociale.",
  },
  {
    icon: Share2,
    no: "03",
    title: "Partager notre Site web",
    text: "Vous pouvez apporter votre touche à la réalisation de nos actions en permettant à votre entourage de nous connaitre. Un simple partage suffit.",
  },
];

export function HowToHelpSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?w=700&q=80&fit=crop"
              alt="Aide humanitaire"
              className="w-full rounded-lg shadow-lg object-cover"
              style={{ height: "460px" }}
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              <span className="text-orange-500">Comment Nous Aider</span> ?
            </h2>
            <p className="text-gray-600 mb-8">
              Nous acceptons les dons en nature ainsi que les dons en numéraire. Vous pouvez également partager notre site web afin de permettre à d'autres volontaires de nous aider.
            </p>

            <div className="flex flex-col gap-6">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.no} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-orange-500" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-orange-500 font-bold text-sm">{step.no}</span>
                        <h3 className="font-bold text-gray-800">{step.title}</h3>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{step.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
