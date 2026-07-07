import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-gold-500 shadow-lg shadow-primary-500/20 transition-transform group-hover:scale-105">
            <Building2 className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-white">Dubai RE Analyzer</p>
            <p className="text-[11px] text-slate-400">AI-powered investment memos</p>
          </div>
        </Link>
        <div className="hidden items-center gap-6 text-sm text-slate-300 sm:flex">
          <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-400">
            25 curated listings
          </span>
        </div>
      </div>
    </header>
  );
}
