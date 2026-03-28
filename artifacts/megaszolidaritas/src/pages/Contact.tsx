import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { MapPin, Mail, Users } from "lucide-react";

type FormData = {
  nom: string;
  email: string;
  sujet: string;
  message: string;
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();

  const onSubmit = () => {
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
          <h1 className="text-4xl font-bold mb-3">Contact</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">Accueil</span></Link>
            {" > "} Contact
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Address */}
            <div className="text-center p-8 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">Notre Adresse</h3>
              <p className="text-gray-600 text-sm">Via Varrone, 27</p>
              <p className="text-gray-600 text-sm">03043 Cassino FR, Italia</p>
            </div>

            {/* Email */}
            <div className="text-center p-8 bg-gray-50 rounded-lg hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-7 h-7 text-orange-500" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg mb-2">Email</h3>
              <a
                href="mailto:contact@megaszolidaritas.org"
                className="text-orange-500 hover:text-orange-600 text-sm transition-colors"
              >
                contact@megaszolidaritas.org
              </a>
            </div>

            {/* Volunteer */}
            <div className="text-center p-8 bg-orange-500 rounded-lg text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2">Devenir Volontaire</h3>
              <p className="text-orange-100 text-sm mb-4">
                Rejoignez notre réseau international de volontaires et faites la différence.
              </p>
              <Link href="/contact">
                <span className="inline-block bg-white text-orange-500 hover:bg-orange-50 font-semibold text-sm px-4 py-2 rounded transition-colors cursor-pointer">
                  Nous rejoindre
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                <span className="text-orange-500">Nous</span> contacter
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Vous avez une question, souhaitez vous engager ou avez besoin d'informations supplémentaires ? N'hésitez pas à nous écrire, nous vous répondrons dans les plus brefs délais.
              </p>

              {submitted ? (
                <div className="text-center py-12 bg-green-50 rounded-lg">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Message envoyé !</h4>
                  <p className="text-gray-600 mb-6">
                    Merci pour votre message. Nous vous répondrons dans les plus brefs délais.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition-colors text-sm"
                  >
                    Nouveau message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
                    <input
                      data-testid="input-contact-nom"
                      {...register("nom", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.nom ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                    <input
                      data-testid="input-contact-email"
                      type="email"
                      {...register("email", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.email ? "border-red-400" : "border-gray-300"}`}
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Sujet *</label>
                    <input
                      data-testid="input-contact-sujet"
                      {...register("sujet", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.sujet ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Sujet de votre message"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                    <textarea
                      data-testid="input-contact-message"
                      {...register("message", { required: true })}
                      rows={5}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none ${errors.message ? "border-red-400" : "border-gray-300"}`}
                      placeholder="Votre message..."
                    />
                  </div>
                  <button
                    data-testid="button-submit-contact"
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded transition-colors text-sm uppercase tracking-wide"
                  >
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>

            {/* Become volunteer info */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                <span className="text-orange-500">Agir</span> avec nous
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Vous souhaitez vous engager à nos côtés et contribuer à nos actions ? Il existe plusieurs manières de nous soutenir et de faire partie de la famille MEGA SZOLIDARITÁS.
              </p>

              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: "🤝",
                    title: "Devenir volontaire",
                    text: "Rejoignez notre réseau de volontaires et participez directement à nos missions sur le terrain ou à distance.",
                  },
                  {
                    icon: "💝",
                    title: "Faire un don",
                    text: "Soutenez nos actions en faisant un don, quelle que soit sa nature. Chaque contribution compte pour améliorer des vies.",
                  },
                  {
                    icon: "📣",
                    title: "Parler de nous",
                    text: "Partagez notre site web et nos actions sur les réseaux sociaux pour nous faire connaître et nous aider à toucher plus de personnes.",
                  },
                  {
                    icon: "🌍",
                    title: "Devenir partenaire",
                    text: "Vous représentez une entreprise ou une organisation ? Devenez notre partenaire institutionnel pour amplifier notre impact.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-orange-50 transition-colors">
                    <span className="text-2xl flex-shrink-0">{item.icon}</span>
                    <div>
                      <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
