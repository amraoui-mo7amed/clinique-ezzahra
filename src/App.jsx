import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import {
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Activity,
  Brain,
  Bone,
  Baby,
  Stethoscope,
  Microscope,
  X,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import InteractiveTool from './components/InteractiveTool';

const TAB_GROUPS = [
  {
    id: 'urgences',
    label: 'Urgences & Chirurgie',
    items: [
      {
        title: 'Urgences Médicales & Chirurgicales 24/7',
        desc: 'Accueil continu jour et nuit pour les urgences vitales, traumatologiques et chirurgicales.',
        icon: Activity,
      },
      {
        title: 'Chirurgie Générale, Viscérale & Laparoscopique',
        desc: 'Interventions mini-invasives et chirurgie spécialisée dans des blocs opératoires équipés.',
        icon: Stethoscope,
      },
      {
        title: 'Chirurgie Urologique',
        desc: 'Prise en charge médico-chirurgicale des pathologies urologiques.',
        icon: Stethoscope,
      },
    ],
  },
  {
    id: 'specialisee',
    label: 'Neuro & Orthopédie',
    items: [
      {
        title: 'Neurochirurgie & Neurologie',
        desc: 'Prise en charge des pathologies cérébrales, médullaires et neurologiques complexes.',
        icon: Brain,
      },
      {
        title: 'Orthopédie & Traumatologie',
        desc: 'Chirurgie articulaire, traumatologie osseuse et suivi post-opératoire.',
        icon: Bone,
      },
    ],
  },
  {
    id: 'mere',
    label: 'Mère, Enfant & Diagnostic',
    items: [
      {
        title: 'Maternité, Pédiatrie & Néonatologie',
        desc: 'Gynécologie-obstétrique, accouchements, chirurgie pédiatrique et soins néonatals.',
        icon: Baby,
      },
      {
        title: 'Imagerie, Laboratoire, ORL & Gastro',
        desc: 'Radiologie numérisée, échographie, laboratoire d’analyses, ORL et hépato-gastro-entérologie.',
        icon: Microscope,
      },
    ],
  },
];

const PHONES = [
  { label: 'Urgences & Accueil', num: '0798 22 06 36', href: 'tel:+213798220636' },
  { label: 'Standard Fixe', num: '031 69 26 17', href: 'tel:+21331692617' },
  { label: 'Ligne Mobile', num: '0560 94 60 84', href: 'tel:+213560946084' },
];

export default function App() {
  const rootRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState(TAB_GROUPS[0].id);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 550);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.zahra-cmd', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.45,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const currentGroup = TAB_GROUPS.find((t) => t.id === activeTab) || TAB_GROUPS[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2000);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#061326] text-white">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040C18]"
          >
            <BrandLogo />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Command Header */}
      <div className="bg-[#14B8A6] text-[#061326] py-2.5 px-6 text-xs font-bold">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span className="uppercase tracking-[0.18em]">
            URGENCES &amp; HOSPITALISATION 24H/24 · ZOUAGHI, CONSTANTINE
          </span>
          <a href="tel:+213798220636" className="underline">
            Ligne Urgence : 0798 22 06 36
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#061326]/90 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#"><BrandLogo /></a>
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#14B8A6] text-[#061326] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-bold hover:bg-white transition-colors"
          >
            Admission / RDV
          </button>
        </div>
      </header>

      {/* Civic Hospital Hero */}
      <section className="py-16 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <div className="zahra-cmd text-xs uppercase tracking-[0.22em] text-[#14B8A6] font-semibold mb-4">
              15, Boulevard des Cliniques · Zouaghi, Constantine
            </div>
            <h1 className="zahra-cmd font-display text-5xl sm:text-7xl leading-[1.01]">
              Chirurgie pluridisciplinaire &amp;{' '}
              <span className="italic text-[#14B8A6]">urgences</span> 24/7.
            </h1>
          </div>
          <div className="lg:col-span-4 zahra-cmd space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              Neurochirurgie, chirurgie viscérale, orthopédie, urologie, maternité, pédiatrie et
              imagerie médicale à Constantine.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#14B8A6] text-[#061326] px-6 py-3 text-sm font-bold"
              >
                Rendez-vous
              </button>
              <a
                href="tel:+213798220636"
                className="rounded-full border border-white/25 px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#14B8A6]" /> 0798 22 06 36
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Tabbed Department Explorer */}
      <section id="specialites" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 mb-10">
            {TAB_GROUPS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#14B8A6] text-[#061326]'
                    : 'bg-[#0B1B34] text-slate-300 border border-white/10 hover:border-[#14B8A6]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentGroup.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {currentGroup.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-3xl bg-[#0B1B34] border border-white/10 p-8"
                  >
                    <Icon className="w-6 h-6 text-[#14B8A6] mb-6" />
                    <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* 3-Column Emergency Contact Matrix */}
      <section id="contact" className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-5">
          {PHONES.map((p) => (
            <a
              key={p.num}
              href={p.href}
              className="rounded-3xl bg-[#0B1B34] border border-white/10 p-7 hover:border-[#14B8A6] transition-colors"
            >
              <div className="text-xs uppercase tracking-widest text-[#14B8A6]">{p.label}</div>
              <div className="font-display text-3xl text-white mt-2">{p.num}</div>
            </a>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-5 rounded-3xl bg-[#0B1B34] border border-white/10 p-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 text-sm text-slate-300">
            <MapPin className="w-5 h-5 text-[#14B8A6]" />
            <span>15, Boulevard des Cliniques, Zouaghi, Constantine</span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Clinique+Ezzahra+Constantine"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#14B8A6] text-[#061326] px-6 py-2.5 text-sm font-bold inline-flex items-center gap-2"
          >
            Google Maps <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-slate-400 text-center">
        © {new Date().getFullYear()} Clinique Médico-Chirurgicale Ezzahra (مصحة الزهراء) — Constantine.
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#0B1B34] border border-white/15 rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center">
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#14B8A6] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande enregistrée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Prendre Rendez-vous</h3>
                  <input required type="text" placeholder="Nom complet" className="w-full rounded-xl bg-[#061326] border border-white/15 px-4 py-3 text-sm text-white" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl bg-[#061326] border border-white/15 px-4 py-3 text-sm text-white" />
                  <button type="submit" className="w-full rounded-full bg-[#14B8A6] text-[#061326] py-3.5 text-sm font-bold">
                    Confirmer
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
