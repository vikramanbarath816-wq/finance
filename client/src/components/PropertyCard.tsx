import { motion } from 'framer-motion';
import { BedDouble, Bath, Ruler, MapPin } from 'lucide-react';
import { Property } from '../types';
import { BorderBeam } from './ui/border-beam';

export default function PropertyCard({ property }: { property: Property }) {
  const yieldVal = ((property.monthlyRent * 12) / property.price * 100).toFixed(1);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary-500/10"
    >
      <BorderBeam size={80} duration={8} className="opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-primary-600">{property.type}</p>
          <h3 className="mt-0.5 font-semibold leading-snug text-slate-900">{property.title}</h3>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5" /> {property.location}
          </p>
        </div>
        <span className="shrink-0 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">
          {yieldVal}% yield
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
        <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" /> {property.bedrooms}</span>
        <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.bathrooms}</span>
        <span className="flex items-center gap-1"><Ruler className="h-4 w-4" /> {property.sizeSqft.toLocaleString()} sqft</span>
      </div>

      <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
        <div>
          <p className="text-lg font-bold text-slate-900">AED {property.price.toLocaleString()}</p>
          <p className="text-xs text-slate-500">AED {property.monthlyRent.toLocaleString()}/mo rent</p>
        </div>
        <span className="text-xs font-medium text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
          Analyze &rarr;
        </span>
      </div>
    </motion.div>
  );
}
