import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { useState } from "react";

type FormData = {
  nom: string;
  prenom: string;
  email: string;
  pays: string;
  montant: string;
  motif: string;
  message: string;
};

export default function ObtenirUnDon() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    setSubmitted(true);
    reset();
  };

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
          <h1 className="text-4xl font-bold mb-3">Obtenir un Don</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">Accueil</span></Link>
            {" > "} Obtenir un Don
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                <span className="text-orange-500">Comment obtenir</span> un don gratuit ?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                La fondation MEGA SZOLIDARITÁS offre gratuitement des dons en numéraire allant jusqu'à <strong>150.000,00 EUR</strong> à toute personne en situation difficile qui en fait la demande.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                La fondation collecte des dons en nature et en numéraire auprès des donateurs volontaires partout dans le monde pour les distribuer en retour aux personnes physiques en situation difficile en vue de leur venir en aide.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                La meilleure manière de remercier notre fondation est d'utiliser consciemment le don perçu dans un but lucratif et légal pour en retour devenir aussi membre donateur de notre fondation.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  {
                    step: "01",
                    title: "Remplissez le formulaire",
                    text: "Complétez tous les champs du formulaire de demande de don avec vos informations personnelles.",
                  },
                  {
                    step: "02",
                    title: "Explication de votre situation",
                    text: "Décrivez clairement votre situation financière et la raison pour laquelle vous avez besoin d'un soutien.",
                  },
                  {
                    step: "03",
                    title: "Traitement de votre demande",
                    text: "Notre équipe examine votre demande et vous contacte dans les plus brefs délais pour vous informer de la décision.",
                  },
                  {
                    step: "04",
                    title: "Réception du don",
                    text: "En cas d'acceptation, le don vous est versé directement sur votre compte bancaire ou via virement.",
                  },
                ].map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0 text-sm">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{step.title}</h3>
                      <p className="text-sm text-gray-600">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="bg-gray-50 rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Formulaire de demande de don</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Demande envoyée !</h4>
                  <p className="text-gray-600 mb-6">
                    Votre demande a bien été reçue. Notre équipe va l'examiner et vous contactera sous 48 heures.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition-colors text-sm"
                  >
                    Nouvelle demande
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nom *</label>
                      <input
                        data-testid="input-nom"
                        {...register("nom", { required: true })}
                        className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.nom ? "border-red-400" : "border-gray-300"}`}
                        placeholder="Votre nom"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Prénom *</label>
                      <input
                        data-testid="input-prenom"
                        {...register("prenom", { required: true })}
                        className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.prenom ? "border-red-400" : "border-gray-300"}`}
                        placeholder="Votre prénom"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      data-testid="input-email"
                      type="email"
                      {...register("email", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.email ? "border-red-400" : "border-gray-300"}`}
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Pays de résidence *</label>
                    <input
                      data-testid="input-pays"
                      {...register("pays", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.pays ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Votre pays"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Montant souhaité (EUR) *</label>
                    <input
                      data-testid="input-montant"
                      type="number"
                      {...register("montant", { required: true, min: 1, max: 150000 })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.montant ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Montant en EUR (max 150 000)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Motif de la demande *</label>
                    <input
                      data-testid="input-motif"
                      {...register("motif", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.motif ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Motif principal (ex: médical, immobilier, professionnel...)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Décrivez votre situation *</label>
                    <textarea
                      data-testid="input-message"
                      {...register("message", { required: true })}
                      rows={4}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none ${errors.message ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Expliquez en détail votre situation et pourquoi vous avez besoin de ce soutien..."
                    />
                  </div>

                  <button
                    data-testid="button-submit-demande"
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded transition-colors text-sm uppercase tracking-wide"
                  >
                    Envoyer ma demande
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
