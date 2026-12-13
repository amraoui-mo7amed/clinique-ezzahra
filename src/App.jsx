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
    <div ref={rootRef} className="min-h-screen bg-[#F4FAFC] text-[#35296E]">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.55 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
          >
            <BrandLogo />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Command Header */}
      <div className="bg-[#35296E] text-white py-2.5 px-6 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <span className="uppercase tracking-[0.18em]">
            URGENCES &amp; HOSPITALISATION 24H/24 · ZOUAGHI, CONSTANTINE
          </span>
          <a href="tel:+213798220636" className="text-[#3EAEC4] underline">
            Ligne Urgence : 0798 22 06 36
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 backdrop-blur-xl bg-white/90 border-b border-[#35296E]/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#"><BrandLogo /></a>
          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#35296E] text-white px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#3EAEC4] transition-colors"
          >
            Admission / RDV
          </button>
        </div>
      </header>

      {/* Civic Hospital Hero */}
      <section className="py-16 px-6 bg-white border-b border-[#35296E]/10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <div className="zahra-cmd text-xs uppercase tracking-[0.22em] text-[#3EAEC4] font-semibold mb-4">
              15, Boulevard des Cliniques · Zouaghi, Constantine
            </div>
            <h1 className="zahra-cmd font-display text-5xl sm:text-7xl leading-[1.01] text-[#35296E]">
              Chirurgie pluridisciplinaire &amp;{' '}
              <span className="italic text-[#3EAEC4]">urgences</span> 24/7.
            </h1>
            <p className="mt-6 text-base text-[#35296E]/75 max-w-2xl leading-relaxed">
              Neurochirurgie, chirurgie viscérale, orthopédie, urologie, maternité, pédiatrie et
              imagerie médicale à Constantine.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#35296E] text-white px-7 py-3.5 text-sm font-bold hover:bg-[#3EAEC4] transition-colors"
              >
                Rendez-vous
              </button>
              <a
                href="tel:+213798220636"
                className="rounded-full border border-[#35296E]/25 px-7 py-3.5 text-sm font-semibold inline-flex items-center gap-2 hover:border-[#3EAEC4]"
              >
                <Phone className="w-4 h-4 text-[#3EAEC4]" /> 0798 22 06 36
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 zahra-cmd flex justify-center">
            <div className="rounded-3xl bg-[#F4FAFC] border border-[#3EAEC4]/30 p-8 shadow-sm">
              <img src="/logo.jpg" alt="Logo officiel Clinique Ezzahra" className="w-48 h-48 object-contain mx-auto" />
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
                    ? 'bg-[#35296E] text-white'
                    : 'bg-white text-[#35296E] border border-[#35296E]/15 hover:border-[#3EAEC4]'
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
                    className="rounded-3xl bg-white border border-[#35296E]/10 p-8 shadow-sm"
                  >
                    <Icon className="w-6 h-6 text-[#3EAEC4] mb-6" />
                    <h3 className="font-display text-2xl sm:text-3xl text-[#35296E] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#35296E]/75 leading-relaxed">{item.desc}</p>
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
              className="rounded-3xl bg-white border border-[#35296E]/10 p-7 hover:border-[#3EAEC4] transition-colors shadow-sm"
            >
              <div className="text-xs uppercase tracking-widest text-[#3EAEC4] font-semibold">{p.label}</div>
              <div className="font-display text-3xl text-[#35296E] mt-2">{p.num}</div>
            </a>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-5 rounded-3xl bg-[#35296E] text-white p-7 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 text-sm text-white/85">
            <MapPin className="w-5 h-5 text-[#3EAEC4]" />
            <span>15, Boulevard des Cliniques, Zouaghi, Constantine</span>
          </div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Clinique+Ezzahra+Constantine"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#3EAEC4] text-white px-6 py-2.5 text-sm font-bold inline-flex items-center gap-2 hover:bg-white hover:text-[#35296E] transition-colors"
          >
            Google Maps <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-[#35296E]/10 text-xs text-[#35296E]/60 text-center">
        © {new Date().getFullYear()} Clinique Médico-Chirurgicale Ezzahra (مصحة الزهراء) — Constantine.
      </footer>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#35296E]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-[#35296E]/15 rounded-3xl max-w-lg w-full p-8 relative"
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#35296E]/10 flex items-center justify-center text-[#35296E]">
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#3EAEC4] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-[#35296E]">Demande enregistrée</h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-[#35296E]">Prendre Rendez-vous</h3>
                  <input required type="text" placeholder="Nom complet" className="w-full rounded-xl bg-[#F4FAFC] border border-[#35296E]/20 px-4 py-3 text-sm text-[#35296E]" />
                  <input required type="tel" placeholder="Téléphone" className="w-full rounded-xl bg-[#F4FAFC] border border-[#35296E]/20 px-4 py-3 text-sm text-[#35296E]" />
                  <button type="submit" className="w-full rounded-full bg-[#35296E] text-white py-3.5 text-sm font-bold">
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
