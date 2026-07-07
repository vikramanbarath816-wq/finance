import { motion } from 'framer-motion';
import { NumberTicker } from './ui/number-ticker';
import { FlickeringGrid } from './ui/flickering-grid';
import { Particles } from './ui/particles';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-slate-950">
      <FlickeringGrid
        className="absolute inset-0 [mask-image:radial-gradient(ellipse_60%_100%_at_50%_0%,#000_60%,transparent_100%)]"
        squareSize={4}
        gridGap={6}
        color="#64748b"
        maxOpacity={0.35}
        flickerChance={0.15}
      />
      <Particles
        className="absolute inset-0"
        quantity={140}
        ease={70}
        color="#c9a35b"
        size={0.6}
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #14b8a6 0%, transparent 70%)' }}
      />
      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-primary-100">
            Live market comps &middot; AI investment memos
          </span>
          <h1 className="mt-4 max-w-2xl bg-gradient-to-r from-white via-teal-200 to-gold-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl">
            Underwrite Dubai property in minutes, not days.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300">
            Model mortgage cashflow, cap rate, and 10-year ROI on 30 curated Dubai listings,
            then generate a client-ready investment memo instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          <Stat label="Properties" value={30} suffix="" />
          <Stat label="Avg. yield" value={6.4} suffix="%" decimals={1} />
          <Stat label="Locations" value={22} suffix="" />
          <Stat label="Avg. price/sqft" value={1750} suffix=" AED" />
        </motion.div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  suffix,
  decimals = 0,
}: {
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
      <p className="text-xl font-bold text-white">
        <NumberTicker value={value} decimalPlaces={decimals} />
        {suffix}
      </p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}
