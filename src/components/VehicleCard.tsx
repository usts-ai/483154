import { motion } from 'framer-motion';

type VehicleCardProps = {
  name: string;
  category: string;
  image: string;
  price: string;
  range: string;
  delay: number;
};

export default function VehicleCard({ name, category, image, price, range, delay }: VehicleCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay }}
      whileHover={{ y: -10 }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#06111f]/80 shadow-2xl shadow-cyan-950/40"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06111f] via-[#06111f]/25 to-transparent" />
        <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white backdrop-blur-xl">
          {category}
        </div>
      </div>
      <div className="space-y-5 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-2xl font-black text-white">{name}</h3>
            <p className="mt-1 text-sm text-slate-300">{range}</p>
          </div>
          <div className="rounded-2xl bg-cyan-300 px-4 py-3 text-right text-[#04111f]">
            <p className="text-xs font-bold uppercase tracking-widest">Dès</p>
            <p className="text-xl font-black">{price}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold text-slate-200">
          <span className="rounded-2xl bg-white/10 px-3 py-3">Assuré</span>
          <span className="rounded-2xl bg-white/10 px-3 py-3">GPS</span>
          <span className="rounded-2xl bg-white/10 px-3 py-3">24h/24</span>
        </div>
      </div>
    </motion.article>
  );
}
