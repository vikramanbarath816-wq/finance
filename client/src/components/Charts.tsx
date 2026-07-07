import { motion } from 'framer-motion';
import { MetricsResult } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Charts({ metrics }: { metrics: MetricsResult }) {
  const data = metrics.projections.map((roi, i) => ({ year: i + 1, ROI: Number(roi.toFixed(1)) }));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <MetricBox label="Rental yield" value={`${metrics.rentalYield.toFixed(2)}%`} accent />
        <MetricBox label="Cap rate" value={`${metrics.capRate.toFixed(2)}%`} />
        <MetricBox label="Price/sqft" value={`AED ${metrics.pricePerSqft.toFixed(0)}`} />
        <MetricBox label="Area avg/sqft" value={`AED ${metrics.avgCompPsqft.toFixed(0)}`} />
        <MetricBox label="Monthly cashflow" value={`AED ${metrics.netMonthlyCashflow.toFixed(0)}`} accent={metrics.netMonthlyCashflow >= 0} negative={metrics.netMonthlyCashflow < 0} />
        <MetricBox label="5yr ROI" value={`${metrics.fiveYearRoi.toFixed(1)}%`} />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <h3 className="mb-2 font-semibold text-slate-900">Projected ROI on cash invested</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="roiStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0d9488" />
                <stop offset="100%" stopColor="#c9a35b" />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} label={{ value: 'Year', position: 'insideBottom', offset: -3, fontSize: 11 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value: number) => [`${value.toFixed(1)}%`, 'ROI']} labelFormatter={(y) => `Year ${y}`} />
            <Line type="monotone" dataKey="ROI" stroke="url(#roiStroke)" strokeWidth={3} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

function MetricBox({ label, value, accent, negative }: { label: string; value: string; accent?: boolean; negative?: boolean }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3 text-center shadow-sm">
      <p className="text-xs text-slate-500">{label}</p>
      <p className={`font-bold text-lg ${negative ? 'text-red-600' : accent ? 'text-primary-700' : 'text-slate-900'}`}>{value}</p>
    </div>
  );
}
