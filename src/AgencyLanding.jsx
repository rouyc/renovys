import React from "react";
import { motion } from "framer-motion";
import {
  Code,
  Paintbrush,
  Smartphone,
  LineChart,
  Menu,
  ArrowRight,
  Check,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const services = [
  {
    icon: <Code className="w-6 h-6" />,
    title: "Développement web",
    desc: "Sites vitrines, e‑commerce, applications sur mesure (React, Next.js, Node).",
  },
  { icon: <LineChart className="w-6 h-6" />, 
    title: "Automatisation", 
    desc: "Optimisation des processus, intégration d’outils et scripts pour gagner du temps et fiabiliser vos opérations." },
  {
    icon: <Paintbrush className="w-6 h-6" />,
    title: "UI/UX & branding",
    desc: "Design system, maquettes Figma, identité visuelle cohérente.",
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "SEO & growth",
    desc: "Référencement, analytics, optimisation du tunnel de conversion.",
  },
];

const steps = [
  { id: 1, title: "Découverte", desc: "Atelier pour comprendre vos objectifs, vos utilisateurs et vos contraintes." },
  { id: 2, title: "Design", desc: "Wireframes, maquettes haute fidélité, design system réutilisable." },
  { id: 3, title: "Dév.", desc: "Architecture moderne, développement agile, QA continue." },
  { id: 4, title: "Lancement", desc: "Mise en prod sécurisée, suivi, itérations data‑driven." },
];


const portfolio = [
  { title: "Boutique éthique", tag: "E‑commerce", color: "from-indigo-500 to-cyan-500" },
  { title: "SaaS analytique", tag: "Web app", color: "from-rose-500 to-orange-400" },
  { title: "Appli bien‑être", tag: "Mobile", color: "from-emerald-500 to-teal-400" },
];

function Button({ children, className, ...props }) {
  return (
    <button
      className={`px-4 py-2 bg-indigo-500 rounded-xl hover:bg-indigo-600 transition ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className }) {
  return (
    <div className={`p-6 rounded-2xl bg-slate-900 border border-slate-800 ${className}`}>
      {children}
    </div>
  );
}

function CardHeader({ children }) {
  return <div className="mb-3">{children}</div>;
}

function CardTitle({ children }) {
  return <h3 className="text-xl font-semibold">{children}</h3>;
}

function CardContent({ children }) {
  return <div className="text-slate-300 text-sm">{children}</div>;
}


export default function AgencyLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
            <span className="font-semibold tracking-tight">Renovys</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:opacity-80">Services</a>
            <a href="#process" className="hover:opacity-80">Méthode</a>
            <a href="#work" className="hover:opacity-80">Réalisations</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
          </nav>
          <Button className="hidden md:inline-flex">Demander un devis</Button>
          <Button variant="ghost" className="md:hidden" aria-label="Ouvrir le menu">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" aria-hidden>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-500 to-fuchsia-500 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-cyan-500 to-emerald-500 blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-4 pt-20 pb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold tracking-tight"
          >
            Accélérez votre croissance avec des produits numériques élégants et performants
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 text-slate-300 max-w-2xl"
          >
            Nous concevons et développons des expériences web & mobile qui transforment vos idées en résultats mesurables.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" className="rounded-2xl">Commencer un projet <ArrowRight className="ml-2 w-4 h-4" /></Button>
            <Button size="lg" variant="secondary" className="rounded-2xl">Voir nos travaux</Button>
          </motion.div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-xs text-slate-400">
            {[
              "+30 projets livrés",
              "Score NPS 72",
              "100% code auditable",
              "Time‑to‑market x2",
            ].map((k) => (
              <div key={k} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                <span>{k}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Services</h2>
          <p className="text-slate-300 mt-2">De l’idée au produit, nous couvrons toute la chaîne de valeur.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <Card key={s.title} className="bg-slate-900/70 border-slate-800">
              <CardHeader>
                <div className="w-10 h-10 rounded-2xl grid place-items-center bg-slate-800/70 mb-3">{s.icon}</div>
                <CardTitle className="text-lg">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-300">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">Notre méthode</h2>
          <p className="text-slate-300 mt-2">Une approche pragmatique, axée résultats.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((st) => (
            <div key={st.id} className="rounded-2xl p-6 bg-slate-900/70 border border-slate-800">
              <div className="text-sm text-slate-400">Étape {st.id}</div>
              <div className="text-lg font-medium mt-1">{st.title}</div>
              <div className="text-slate-300 mt-2 text-sm">{st.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="work" className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold">Réalisations</h2>
            <p className="text-slate-300 mt-2">Un aperçu de projets récents.</p>
          </div>
          <Button variant="secondary" className="rounded-xl">Demander le portfolio complet</Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {portfolio.map((p) => (
            <div
              key={p.title}
              className={`rounded-3xl p-6 bg-gradient-to-br ${p.color} min-h-[220px] flex flex-col justify-end`}
            >
              <span className="text-xs uppercase tracking-wide opacity-90">{p.tag}</span>
              <h3 className="text-2xl font-semibold">{p.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-semibold">FAQ</h2>
          <p className="text-slate-300 mt-2">Les questions fréquentes de nos clients.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              q: "Quels délais pour un site vitrine ?",
              a: "En moyenne 2 à 4 semaines selon le contenu et le niveau de personnalisation.",
            },
            {
              q: "Proposez‑vous la maintenance ?",
              a: "Oui, via des forfaits mensuels incluant mises à jour, sauvegardes et monitoring.",
            },
            {
              q: "Travaillez‑vous avec des startups ?",
              a: "Souvent ! Nous aimons prototyper rapidement et itérer avec la donnée.",
            },
            {
              q: "Pouvez‑vous reprendre un projet existant ?",
              a: "Oui, nous auditons le code, priorisons les chantiers et stabilisons la livraison.",
            },
          ].map((item) => (
            <div key={item.q} className="rounded-2xl p-6 bg-slate-900/70 border border-slate-800">
              <div className="font-medium">{item.q}</div>
              <div className="text-slate-300 mt-2 text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-4 py-16">
        <div className="rounded-3xl p-8 md:p-12 bg-slate-900/70 border border-slate-800">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold">Discutons de votre projet</h2>
              <p className="text-slate-300 mt-2">Décrivez vos besoins, nous revenons vers vous avec une proposition claire.</p>
              <div className="mt-6 space-y-2 text-sm text-slate-300">
                <div className="flex items-center gap-2"><Mail className="w-4 h-4" /> contact@votresite.fr</div>
                <div className="flex items-center gap-2"><Phone className="w-4 h-4" /> +33 6 12 34 56 78</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Paris, France</div>
              </div>
            </div>
            <form className="space-y-4">
              <div>
                <label className="text-sm text-slate-300">Nom</label>
                <input className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800 outline-none focus:ring focus:ring-indigo-500/30" placeholder="Votre nom" />
              </div>
              <div>
                <label className="text-sm text-slate-300">Email</label>
                <input type="email" className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800 outline-none focus:ring focus:ring-indigo-500/30" placeholder="vous@exemple.com" />
              </div>
              <div>
                <label className="text-sm text-slate-300">Message</label>
                <textarea rows={4} className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800 outline-none focus:ring focus:ring-indigo-500/30" placeholder="Parlez‑nous de votre projet…" />
              </div>
              <Button className="w-full rounded-xl">Envoyer</Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-800/60 py-8">
        <div className="max-w-6xl mx-auto px-4 text-sm text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>© {new Date().getFullYear()} Renovys — Tous droits réservés.</div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-80">Mentions légales</a>
            <a href="#" className="hover:opacity-80">Politique de confidentialité</a>
            <a href="#" className="hover:opacity-80">RGPD</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
