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
      <div className="max-w-7xl mx-auto rounded-[2rem] bg-[#0B1B34] border border-white/10 p-8 sm:p-12">
        <div className="max-w-2xl mb-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#14B8A6] font-semibold">
            Guide d&apos;Admission Rapide
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mt-2">
            Préparez votre venue à la Clinique Ezzahra
          </h2>
          <p className="mt-2 text-sm text-slate-300">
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
                    ? 'border-[#14B8A6] bg-[#14B8A6]/15 text-white'
                    : 'border-white/10 bg-[#061326] text-slate-300 hover:border-white/25'
                }`}
              >
                <div className="text-sm font-medium">{a.title}</div>
                <div className="text-xs text-[#14B8A6] mt-1">{a.phone}</div>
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
                className="rounded-3xl bg-[#061326] border border-white/10 p-7 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#14B8A6]">
                      <ShieldAlert className="w-3.5 h-3.5" />
                      Ligne Directe Pôle
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl text-white mt-1">
                      {selected.title}
                    </h3>
                  </div>
                  <a
                    href={selected.href}
                    className="rounded-full bg-[#14B8A6] text-[#061326] px-5 py-2.5 text-sm font-bold hover:bg-white transition-colors inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    {selected.phone}
                  </a>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="text-xs uppercase tracking-widest text-slate-400">
                    Documents &amp; consignes :
                  </div>
                  {selected.docs.map((d) => (
                    <div key={d} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckSquare className="w-4 h-4 text-[#14B8A6] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 pt-5 border-t border-white/10 flex justify-end">
                  <button
                    onClick={onBook}
                    className="text-xs uppercase tracking-[0.18em] font-semibold text-[#14B8A6] hover:text-white transition-colors"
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
