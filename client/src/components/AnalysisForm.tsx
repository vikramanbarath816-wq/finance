import { useState } from 'react';
import { AnalysisInput } from '../types';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Loader2, Sparkles } from 'lucide-react';

interface Props {
  onSubmit: (input: AnalysisInput) => void;
  loading: boolean;
}

export default function AnalysisForm({ onSubmit, loading }: Props) {
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [mortgageRate, setMortgageRate] = useState(5.0);
  const [loanYears, setLoanYears] = useState(25);
  const [appreciationRate, setAppreciationRate] = useState(3.0);
  const [expenseRatio, setExpenseRatio] = useState(10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ downPaymentPct, mortgageRate, loanYears, appreciationRate, expenseRatio });
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Investment assumptions</h2>
        <p className="text-sm text-slate-500">Tune the deal terms, then generate a client-ready memo.</p>
      </div>

      <SliderField label="Down payment" value={downPaymentPct} unit="%" min={0} max={100} step={1} onChange={setDownPaymentPct} />
      <SliderField label="Mortgage rate" value={mortgageRate} unit="%" min={0} max={15} step={0.1} onChange={setMortgageRate} />
      <SliderField label="Loan term" value={loanYears} unit=" yrs" min={1} max={30} step={1} onChange={setLoanYears} />
      <SliderField label="Annual appreciation" value={appreciationRate} unit="%" min={0} max={10} step={0.1} onChange={setAppreciationRate} />
      <SliderField label="Expense ratio" value={expenseRatio} unit="%" min={0} max={30} step={0.5} onChange={setExpenseRatio} />

      <Button type="submit" className="w-full gap-2 bg-primary-700 hover:bg-primary-600" disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
        {loading ? 'Analyzing...' : 'Run analysis & generate memo'}
      </Button>
    </form>
  );
}

function SliderField({
  label, value, unit, min, max, step, onChange,
}: {
  label: string; value: number; unit: string; min: number; max: number; step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <Label>{label}</Label>
        <span className="text-sm font-semibold text-primary-700">{value}{unit}</span>
      </div>
      <Slider min={min} max={max} step={step} value={[value]} onValueChange={([v]) => onChange(v)} />
    </div>
  );
}
