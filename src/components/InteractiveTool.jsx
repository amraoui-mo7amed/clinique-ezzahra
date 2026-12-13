import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, CheckSquare, ShieldAlert } from 'lucide-react';

const ADMISSIONS = [
  {
    id: 'urgence',
    title: 'Urgences Médico-Chirurgicales 24/7',
    phone: '0798 22 06 36',
    href: 'tel:+213798220636',
    docs: [
      'Pièce d’identité nationale ou passeport',
      'Ordonnances et antécédents médicaux connus',
      'Accès direct 24h/24 au 15 Boulevard des Cliniques, Zouaghi',
    ],
  },
  {
    id: 'chirurgie',
    title: 'Hospitalisation & Chirurgie Programmée',
    phone: '031 69 26 17',
    href: 'tel:+21331692617',
    docs: [
      'Dossier médical complet, imagerie et bilan pré-opératoire',
      'Lettre d’orientation du médecin traitant ou chirurgien',
      'Consultation pré-anesthésique effectuée avant l’admission',
    ],
  },
  {
    id: 'maternite',
    title: 'Gynécologie-Obstétrique & Pédiatrie',
    phone: '0560 94 60 84',
    href: 'tel:+213560946084',
    docs: [
      'Carnet de suivi de grossesse, groupe sanguin et échographies',
      'Livret de famille et pièce d’identité',
      'Équipe de néonatologie et pédiatrie disponible sur place',
    ],
  },
  {
    id: 'imagerie',
    title: 'Imagerie Médicale & Laboratoire',
    phone: '031 69 26 17',
    href: 'tel:+21331692617',
    docs: [
      'Prescription médicale précisant l’examen demandé',
      'Jeûne de 8h recommandé pour les bilans biologiques standards',
      'Anciens clichés pour suivi comparatif',
    ],
  },
];

export default function InteractiveTool({ onBook }) {
  const [selected, setSelected] = useState(ADMISSIONS[0]);

  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-[2rem] bg-white border border-[#35296E]/10 p-8 sm:p-12 shadow-sm">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#3EAEC4] font-semibold">
            Guide d&apos;Admission Rapide
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#35296E] mt-2">
            Préparez votre venue à la Clinique Ezzahra
          </h2>
          <p className="mt-2 text-sm text-[#35296E]/70">
            Sélectionnez votre pôle pour connaître la ligne directe et les documents nécessaires.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-3">
            {ADMISSIONS.map((a) => (
              <button
                key={a.id}
                onClick={() => setSelected(a)}
                className={`w-full text-left rounded-2xl p-4 border transition-colors ${
                  selected.id === a.id
                    ? 'border-[#35296E] bg-[#35296E] text-white'
                    : 'border-[#35296E]/10 bg-[#F4FAFC] text-[#35296E] hover:border-[#3EAEC4]'
                }`}
              >
                <div className="text-sm font-medium">{a.title}</div>
                <div className={`text-xs mt-1 ${selected.id === a.id ? 'text-[#3EAEC4]' : 'text-[#3EAEC4]'}`}>
                  {a.phone}
                </div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl bg-[#F4FAFC] border border-[#35296E]/10 p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#35296E]/10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#3EAEC4] font-semibold">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Ligne Directe Pôle
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#35296E] mt-1">
                      {selected.title}
                    </h3>
                  </div>
                  <a
                    href={selected.href}
                    className="rounded-full bg-[#3EAEC4] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#35296E] transition-colors inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    {selected.phone}
                  </a>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="text-xs uppercase tracking-widest text-[#35296E]/60 font-semibold">
                    Documents &amp; consignes :
                  </div>
                  {selected.docs.map((d) => (
                    <div key={d} className="flex items-start gap-3 text-sm text-[#35296E]">
                      <CheckSquare className="w-4 h-4 text-[#3EAEC4] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-[#35296E]/10 flex justify-end">
                  <button
                    onClick={onBook}
                    className="text-xs uppercase tracking-[0.18em] font-semibold text-[#35296E] hover:text-[#3EAEC4] transition-colors"
                  >
                    Planifier une consultation / admission →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
