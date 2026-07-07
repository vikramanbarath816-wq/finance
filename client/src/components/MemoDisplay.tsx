import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Copy, Check, FileText } from 'lucide-react';

export default function MemoDisplay({ memo }: { memo: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(memo);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="absolute right-4 top-4">
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? <Check className="h-4 w-4 text-primary-600" /> : <Copy className="h-4 w-4" />}
        </Button>
      </div>
      <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
        <FileText className="h-5 w-5 text-primary-600" /> Investment memo
      </h2>
      <div className="prose prose-sm max-w-none whitespace-pre-line text-slate-700">{memo}</div>
    </motion.div>
  );
}
