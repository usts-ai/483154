import { motion } from 'framer-motion';
import GlassCard from '../components/GlassCard';
import VehicleCard from '../components/VehicleCard';

const vehicles = [
  {
    name: 'Tesla Model Y',
    category: 'Électrique',
    price: '79€',
    range: 'Autonomie 455 km, idéal pour ville et week-end',
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Range Rover Velar',
    category: 'Premium',
    price: '119€',
    range: 'Confort haut de gamme, livraison à domicile',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85',
  },
  {
    name: 'Mini Cooper S',
    category: 'Urbain',
    price: '49€',
    range: 'Compacte agile, stationnement simplifié',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85',
  },
];

const steps = [
  'Choisir un véhicule disponible',
  'Réserver en quelques secondes',
  'Déverrouiller et partir',
];

const metrics = [
  { label: 'Véhicules prêts', value: '248' },
  { label: 'Réservations ce mois', value: '12K' },
  { label: 'Satisfaction client', value: '98%' },
];

export default function VehicleRentalHome() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#02070f] text-white">
      <section className="relative isolate min-h-screen overflow-hidden px-4 pb-16 pt-5 sm:px-6 lg:px-10">
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(0,201,255,0.24),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(198,40,40,0.23),transparent_28%),linear-gradient(135deg,#02070f_0%,#06162a_55%,#030814_100%)]" />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 26, 0], rotate: [0, 4, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[-120px] top-24 -z-10 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl sm:h-[30rem] sm:w-[30rem]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -20, 0], x: [0, 18, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-[-100px] -z-10 h-64 w-64 rounded-full bg-red-600/20 blur-3xl sm:h-96 sm:w-96"
        />

        <header className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-2xl sm:px-6">
          <a href="#accueil" className="group flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-600 font-black text-[#02070f] shadow-lg shadow-cyan-500/30">
              NR
            </span>
            <span className="text-lg font-black tracking-tight">NovaRoute</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-200 md:flex">
            {['Véhicules', 'Réservation', 'Application', 'Avis'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            ))}
          </nav>
          <a
            href="#reservation"
            className="rounded-full bg-white px-5 py-3 text-sm font-black text-[#04111f] transition hover:bg-cyan-300 hover:shadow-xl hover:shadow-cyan-300/25"
          >
            Réserver
          </a>
        </header>

        <div id="accueil" className="mx-auto grid max-w-7xl items-center gap-12 pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:pt-24">
          <div className="text-center lg:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mx-auto mb-5 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-5 py-2 text-xs font-black uppercase tracking-[0.35em] text-cyan-200 lg:mx-0"
            >
              Location instantanée nouvelle génération
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl font-black leading-[0.92] tracking-[-0.08em] text-white sm:text-7xl lg:text-8xl"
            >
              Louez la bonne voiture avant même d'y penser.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22 }}
              className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-300 lg:mx-0"
            >
              Une expérience mobile fluide pour trouver, réserver, payer et gérer chaque trajet avec une interface élégante, rapide et rassurante.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.34 }}
              className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
            >
              <a href="#vehicules" className="rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-8 py-4 text-sm font-black text-[#02070f] shadow-2xl shadow-cyan-500/30 transition hover:scale-105">
                Explorer la flotte
              </a>
              <a href="#application" className="rounded-full border border-white/15 bg-white/10 px-8 py-4 text-sm font-black text-white backdrop-blur-xl transition hover:border-cyan-300/50 hover:bg-white/15">
                Voir le parcours
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[28rem]"
          >
            <div className="absolute inset-x-8 top-10 h-[34rem] rounded-[3rem] bg-cyan-300/25 blur-3xl" />
            <div className="relative rounded-[3rem] border border-white/20 bg-[#071526] p-4 shadow-2xl shadow-black/60">
              <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#07111f]">
                <div className="relative h-64">
                  <img
                    src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85"
                    alt="Voiture sportive disponible à la réservation"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-transparent to-transparent" />
                  <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-black text-[#06111f]">
                    Disponible maintenant
                  </div>
                </div>
                <div className="space-y-5 p-6">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm font-semibold text-cyan-200">Prochaine réservation</p>
                      <h2 className="mt-1 text-3xl font-black">Porsche 911 Carrera</h2>
                    </div>
                    <p className="rounded-2xl bg-cyan-300 px-4 py-3 text-xl font-black text-[#06111f]">149€</p>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {['Paris', '18:30', 'Sécurisé'].map((item) => (
                      <div key={item} className="rounded-2xl bg-white/10 px-3 py-4 text-center text-sm font-bold text-slate-100">
                        {item}
                      </div>
                    ))}
                  </div>
                  <div className="rounded-3xl bg-white/10 p-4">
                    <div className="mb-3 flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-200">Disponibilité flotte</span>
                      <span className="font-black text-cyan-200">82%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: '18%' }}
                        animate={{ width: '82%' }}
                        transition={{ duration: 1.3, delay: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3">
          {metrics.map((metric, index) => (
            <GlassCard key={metric.label} delay={index * 0.08} className="p-7 text-center">
              <p className="text-5xl font-black tracking-tight text-white">{metric.value}</p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">{metric.label}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="vehicules" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-cyan-200">Flotte connectée</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-6xl">Des véhicules prêts, visibles et désirables.</h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {vehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.name} {...vehicle} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section id="reservation" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <GlassCard className="p-8 sm:p-10">
            <p className="text-sm font-black uppercase tracking-[0.35em] text-cyan-200">Réservation fluide</p>
            <h2 className="mt-5 text-4xl font-black tracking-[-0.05em] sm:text-5xl">Un tunnel visuel pensé pour convertir sans friction.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Recherche, disponibilité, assurance, paiement et confirmation restent lisibles en permanence pour inspirer confiance dès le premier trajet.
            </p>
          </GlassCard>
          <div className="grid gap-5">
            {steps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="flex items-center gap-5 rounded-[2rem] border border-white/10 bg-white/[0.07] p-5 backdrop-blur-xl"
              >
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300 to-blue-600 text-xl font-black text-[#02070f]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-black">{step}</h3>
                  <p className="mt-1 text-sm text-slate-300">Transition instantanée, micro-interactions et informations essentielles au bon moment.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="application" className="px-4 py-20 sm:px-6 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.35em] text-cyan-200">Application mobile</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] sm:text-6xl">Tout piloter depuis un espace client clair.</h2>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Les réservations, paiements, notifications et documents sont regroupés dans une interface premium qui reste parfaitement lisible sur téléphone.
            </p>
          </div>
          <GlassCard className="p-5 sm:p-7">
            <div className="rounded-[2rem] bg-[#06111f] p-5">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Bonjour Camille</p>
                  <h3 className="text-2xl font-black">Trajet actif</h3>
                </div>
                <span className="rounded-full bg-green-300 px-4 py-2 text-xs font-black text-green-950">Confirmé</span>
              </div>
              <div className="rounded-[1.5rem] bg-gradient-to-br from-cyan-300 to-blue-600 p-5 text-[#03101e]">
                <p className="text-sm font-black uppercase tracking-widest">Audi Q4 e-tron</p>
                <p className="mt-8 text-4xl font-black">Départ à 16:45</p>
                <p className="mt-2 font-semibold">Agence Opéra, Paris</p>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {['Paiement validé', 'Documents prêts', 'Notification envoyée', 'Support prioritaire'].map((item) => (
                  <div key={item} className="rounded-2xl bg-white/10 p-4 text-sm font-bold text-slate-100">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      <section id="avis" className="px-4 py-20 sm:px-6 lg:px-10">
        <GlassCard className="mx-auto max-w-7xl p-8 text-center sm:p-12">
          <p className="text-sm font-black uppercase tracking-[0.35em] text-cyan-200">Confiance client</p>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-[-0.05em] sm:text-6xl">
            Une plateforme qui transforme la location en expérience mémorable.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Design immersif, parcours guidé, disponibilité transparente et sensation de contrôle à chaque étape.
          </p>
        </GlassCard>
      </section>

      <footer className="px-4 pb-8 pt-14 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-2xl font-black">NovaRoute</p>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-300">Location de véhicules connectée, paiement sécurisé et espace client moderne.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm font-bold text-slate-200">
              {['Mentions légales', 'Confidentialité', 'Assistance', 'LinkedIn', 'Instagram'].map((item) => (
                <a key={item} href="#accueil" className="rounded-full border border-white/10 px-4 py-2 transition hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-100">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
