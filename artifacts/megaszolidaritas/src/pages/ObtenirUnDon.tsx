import { Link } from "wouter";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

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
  const { tr } = useLanguage();

  const onSubmit = (_data: FormData) => {
    setSubmitted(true);
    reset();
  };

  const steps = [
    { step: "01", title: tr.donationPage.step1title, text: tr.donationPage.step1text },
    { step: "02", title: tr.donationPage.step2title, text: tr.donationPage.step2text },
    { step: "03", title: tr.donationPage.step3title, text: tr.donationPage.step3text },
    { step: "04", title: tr.donationPage.step4title, text: tr.donationPage.step4text },
  ];

  return (
    <>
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
          <h1 className="text-4xl font-bold mb-3">{tr.pageHeaders.getDonation}</h1>
          <p className="text-gray-200">
            <Link href="/"><span className="hover:text-orange-400 cursor-pointer">{tr.pageHeaders.home}</span></Link>
            {" > "} {tr.pageHeaders.getDonation}
          </p>
        </div>
      </div>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                <span className="text-orange-500">{tr.donationPage.howTitle}</span> {tr.donationPage.howSubtitle}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">{tr.donationCta.p1}</p>
              <p className="text-gray-600 leading-relaxed mb-6">{tr.donationCta.p2}</p>

              <div className="flex flex-col gap-4">
                {steps.map((step) => (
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

            <div className="bg-gray-50 rounded-lg p-8 shadow-md">
              <h3 className="text-xl font-bold text-gray-800 mb-6">{tr.donationPage.formTitle}</h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">{tr.donationPage.successTitle}</h4>
                  <p className="text-gray-600 mb-6">{tr.donationPage.successText}</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition-colors text-sm"
                  >
                    {tr.donationPage.newRequest}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.nomLabel} *</label>
                      <input
                        {...register("nom", { required: true })}
                        className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.nom ? "border-red-400" : "border-gray-300"}`}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.prenomLabel} *</label>
                      <input
                        {...register("prenom", { required: true })}
                        className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.prenom ? "border-red-400" : "border-gray-300"}`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.emailLabel} *</label>
                    <input
                      type="email"
                      {...register("email", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.email ? "border-red-400" : "border-gray-300"}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.paysLabel} *</label>
                    <input
                      {...register("pays", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.pays ? "border-red-400" : "border-gray-300"}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.montantLabel} *</label>
                    <input
                      type="number"
                      {...register("montant", { required: true, min: 1, max: 150000 })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.montant ? "border-red-400" : "border-gray-300"}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.motifLabel} *</label>
                    <input
                      {...register("motif", { required: true })}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 ${errors.motif ? "border-red-400" : "border-gray-300"}`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{tr.donationPage.messageLabel} *</label>
                    <textarea
                      {...register("message", { required: true })}
                      rows={4}
                      className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300 resize-none ${errors.message ? "border-red-400" : "border-gray-300"}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded transition-colors text-sm uppercase tracking-wide"
                  >
                    {tr.donationPage.submitBtn}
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
