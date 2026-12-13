import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import InteractiveTool from './components/InteractiveTool';

gsap.registerPlugin(ScrollTrigger);

const POLES = [
  {
    code: '01',
    title: 'Urgences Médicales & Chirurgicales 24/7',
    desc: 'Accueil continu jour et nuit pour les urgences vitales, traumatologiques et chirurgicales.',
    icon: Activity,
  },
  {
    code: '02',
    title: 'Chirurgie Viscérale, Laparoscopique & Urologie',
    desc: 'Interventions mini-invasives et chirurgie spécialisée dans des blocs opératoires équipés.',
    icon: Stethoscope,
  },
  {
    code: '03',
    title: 'Neurochirurgie & Neurologie',
    desc: 'Prise en charge des pathologies cérébrales, médullaires et neurologiques complexes.',
    icon: Brain,
  },
  {
    code: '04',
    title: 'Orthopédie & Traumatologie',
    desc: 'Chirurgie articulaire, traumatologie osseuse et rééducation fonctionnelle.',
    icon: Bone,
  },
  {
    code: '05',
    title: 'Maternité, Pédiatrie & Néonatologie',
    desc: 'Gynécologie-obstétrique, accouchements, chirurgie pédiatrique et soins néonatals.',
    icon: Baby,
  },
  {
    code: '06',
    title: 'Imagerie, Laboratoire, ORL & Gastro',
    desc: 'Radiologie numérisée, échographie, laboratoire d’analyses, ORL et hépato-gastro-entérologie.',
    icon: Microscope,
  },
];

const PHONES = [
  { label: 'Urgences & Accueil', num: '0798 22 06 36', href: 'tel:+213798220636' },
  { label: 'Standard Fixe', num: '031 69 26 17', href: 'tel:+21331692617' },
  { label: 'Ligne Mobile', num: '0560 94 60 84', href: 'tel:+213560946084' },
];

export default function App() {
  const rootRef = useRef(null);
  const scrollProgress = useRef(0);
  const [loaded, setLoaded] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scrollProgress.current = self.progress;
        },
      });

      gsap.from('.zahra-hero', {
        y: 36,
        opacity: 0,
        duration: 1,
        stagger: 0.11,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.utils.toArray('.pole-card').forEach((card, i) => {
        gsap.from(card, {
          y: 36,
          opacity: 0,
          duration: 0.8,
          delay: (i % 3) * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setModalOpen(false);
    }, 2200);
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#061326] text-white">
      <AnimatePresence>
        {!loaded && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65 } }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#040C18]"
          >
            <span className="font-display text-4xl sm:text-5xl text-white">
              Clinique Ezzahra
            </span>
            <span className="mt-2 text-lg text-[#14B8A6]">مصحة الزهراء</span>
            <span className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-400">
              Zouaghi · Constantine
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top 24/7 Bar */}
      <div className="bg-[#0B1E3B] border-b border-white/10 py-2.5 px-6 text-xs">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
            <span className="uppercase tracking-[0.18em] text-slate-200">
              Urgences &amp; Hospitalisation 24h/24 · 7j/7
            </span>
          </div>
          <a href="tel:+213798220636" className="font-semibold text-[#14B8A6] hover:text-white">
            0798 22 06 36
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#061326]/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#" className="flex items-baseline gap-3">
            <span className="font-display text-2xl sm:text-3xl text-white">
              Clinique Ezzahra
            </span>
            <span className="text-sm text-[#14B8A6] hidden sm:inline">مصحة الزهراء</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] text-slate-300">
            <a href="#specialites" className="hover:text-[#14B8A6] transition-colors">
              Spécialités
            </a>
            <a href="#contact" className="hover:text-[#14B8A6] transition-colors">
              Urgences &amp; Accès
            </a>
          </nav>

          <button
            onClick={() => setModalOpen(true)}
            className="rounded-full bg-[#14B8A6] text-[#061326] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-bold hover:bg-white transition-colors"
          >
            Rendez-vous
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 py-16 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 z-10">
            <div className="zahra-hero inline-flex items-center gap-2 rounded-full border border-[#14B8A6]/40 bg-[#14B8A6]/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-[#14B8A6] mb-7">
              15 Boulevard des Cliniques · Zouaghi, Constantine
            </div>

            <h1 className="zahra-hero font-display text-5xl sm:text-6xl lg:text-[4.8rem] leading-[1.02] text-white">
              Chirurgie pluridisciplinaire &amp;{' '}
              <span className="italic text-[#14B8A6]">soins intensifs</span> 24/7.
            </h1>

            <p className="zahra-hero mt-6 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
              La Clinique Médico-Chirurgicale Ezzahra (مصحة الزهراء) réunit urgences 24h/24,
              neurochirurgie, chirurgie viscérale, orthopédie, maternité et imagerie médicale à
              Constantine.
            </p>

            <div className="zahra-hero mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => setModalOpen(true)}
                className="rounded-full bg-[#14B8A6] text-[#061326] px-7 py-4 text-sm font-bold hover:bg-white transition-colors"
              >
                Demander une consultation
              </button>
              <a
                href="tel:+213798220636"
                className="rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white hover:border-[#14B8A6] hover:text-[#14B8A6] transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                0798 22 06 36
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 zahra-hero">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.6 }}
              className="rounded-[2.25rem] bg-[#0B1B34] border border-[#14B8A6]/30 p-8 sm:p-10 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#14B8A6] font-semibold">
                    Constantine · Zouaghi
                  </span>
                  <div className="font-display text-3xl text-white mt-1">
                    مصحة الزهراء · 24/7
                  </div>
                </div>
                <Activity className="w-7 h-7 text-[#14B8A6]" />
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  'Urgences 24h/24 & 7j/7',
                  'Neurochirurgie & Neurologie',
                  'Chirurgie Viscérale & Urologie',
                  'Orthopédie & Traumatologie',
                  'Maternité & Néonatologie',
                  'Imagerie & Laboratoire',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#061326] border border-white/10 px-4 py-3 text-sm text-slate-200 flex items-center gap-2.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#14B8A6] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>15, Boulevard des Cliniques</span>
                <a href="tel:+213798220636" className="text-[#14B8A6] font-bold hover:text-white">
                  0798 22 06 36 →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section id="specialites" className="py-24 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#14B8A6] font-semibold">
              Pôles Médico-Chirurgicaux
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Excellence chirurgicale à Constantine
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {POLES.map((pole) => {
              const Icon = pole.icon;
              return (
                <div
                  key={pole.code}
                  className="pole-card rounded-3xl bg-[#0B1B34] border border-white/10 p-8 hover:border-[#14B8A6]/60 transition-colors"
                >
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-xs text-[#14B8A6]">{pole.code}</span>
                    <div className="w-11 h-11 rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">
                    {pole.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{pole.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InteractiveTool onBook={() => setModalOpen(true)} />

      {/* Contact */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto rounded-[2rem] bg-[#0B1B34] border border-white/10 p-8 sm:p-14 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <span className="text-xs uppercase tracking-[0.25em] text-[#14B8A6] font-semibold">
              Zouaghi · Constantine
            </span>
            <h2 className="font-display text-4xl sm:text-5xl text-white mt-3">
              Accès &amp; Numéros d&apos;Urgence
            </h2>
            <div className="mt-8 space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#14B8A6] shrink-0 mt-0.5" />
                <span>15, Boulevard des Cliniques, Zouaghi, Constantine</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#14B8A6] shrink-0" />
                <span>Ouvert 24h/24 et 7j/7</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {PHONES.map((p) => (
              <a
                key={p.num}
                href={p.href}
                className="rounded-2xl bg-[#061326] border border-white/10 p-6 hover:border-[#14B8A6] transition-colors"
              >
                <div className="text-xs uppercase tracking-[0.18em] text-[#14B8A6]">
                  {p.label}
                </div>
                <div className="font-display text-3xl text-white mt-2">{p.num}</div>
              </a>
            ))}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Clinique+Ezzahra+Constantine"
              target="_blank"
              rel="noreferrer"
              className="rounded-2xl bg-[#14B8A6] text-[#061326] p-6 flex items-center justify-between font-bold hover:bg-white transition-colors"
            >
              <div>
                <div className="text-xs uppercase tracking-wider opacity-80">Itinéraire</div>
                <div className="font-display text-2xl mt-1">Google Maps</div>
              </div>
              <ArrowUpRight className="w-6 h-6" />
            </a>
          </div>
        </div>
      </section>

      <footer className="py-8 px-6 border-t border-white/10 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <span>
            © {new Date().getFullYear()} Clinique Médico-Chirurgicale Ezzahra (مصحة الزهراء).
          </span>
          <span>15, Boulevard des Cliniques, Zouaghi, Constantine</span>
        </div>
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
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#14B8A6] mx-auto mb-4" />
                  <h3 className="font-display text-3xl text-white">Demande enregistrée</h3>
                  <p className="mt-2 text-sm text-slate-300">
                    Notre équipe d&apos;accueil vous contactera rapidement.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display text-3xl text-white">Prendre Rendez-vous</h3>
                  <select className="w-full rounded-xl bg-[#061326] border border-white/15 px-4 py-3 text-sm text-white">
                    {POLES.map((p) => (
                      <option key={p.code}>{p.title}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="Nom complet"
                    className="w-full rounded-xl bg-[#061326] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Téléphone"
                    className="w-full rounded-xl bg-[#061326] border border-white/15 px-4 py-3 text-sm text-white"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#14B8A6] text-[#061326] py-3.5 text-sm font-bold hover:bg-white transition-colors"
                  >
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
