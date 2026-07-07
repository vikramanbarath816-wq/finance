import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchProperties } from '../lib/api';
import { Property } from '../types';
import PropertyCard from '../components/PropertyCard';
import PropertyMap from '../components/PropertyMap';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import { Input } from '../components/ui/input';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '../components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Dashboard() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ location: '', type: '', minPrice: '', maxPrice: '' });

  useEffect(() => {
    setLoading(true);
    fetchProperties(filters)
      .then(setProperties)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-6 flex items-center gap-2 text-slate-700">
          <SlidersHorizontal className="h-4 w-4" />
          <h2 className="text-sm font-semibold uppercase tracking-wide">Filter listings</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 mb-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search location"
              className="pl-9"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            />
          </div>
          <Select value={filters.type || 'all'} onValueChange={(v) => setFilters({ ...filters, type: v === 'all' ? '' : v })}>
            <SelectTrigger><SelectValue placeholder="Property type" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="Apartment">Apartment</SelectItem>
              <SelectItem value="Villa">Villa</SelectItem>
              <SelectItem value="Townhouse">Townhouse</SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Min price (AED)"
            type="number"
            value={filters.minPrice}
            onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
          />
          <Input
            placeholder="Max price (AED)"
            type="number"
            value={filters.maxPrice}
            onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-48 animate-pulse rounded-xl bg-slate-200/70" />
                ))}
              </div>
            ) : properties.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center text-slate-500">
                No properties match those filters.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {properties.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.04, 0.4) }}
                  >
                    <Link to={`/property/${p.id}`}>
                      <PropertyCard property={p} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
          <div className="h-[500px] overflow-hidden rounded-xl border border-slate-200 shadow-sm lg:sticky lg:top-24 lg:h-[calc(100vh-140px)]">
            <PropertyMap properties={properties} />
          </div>
        </div>
      </main>
    </div>
  );
}
