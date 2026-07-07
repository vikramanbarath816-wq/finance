import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import { fetchProperty, createAnalysis } from '../lib/api';
import { Property, AnalysisInput, MetricsResult } from '../types';
import AnalysisForm from '../components/AnalysisForm';
import MemoDisplay from '../components/MemoDisplay';
import Charts from '../components/Charts';
import Navbar from '../components/Navbar';

export default function AnalysisPage() {
  const { id } = useParams<{ id: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{ metrics: MetricsResult; memo: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) fetchProperty(Number(id)).then(setProperty).catch(console.error);
  }, [id]);

  const handleAnalyze = async (input: AnalysisInput) => {
    if (!property) return;
    setLoading(true);
    setError(null);
    try {
      const result = await createAnalysis({ propertyId: property.id, ...input });
      setAnalysisResult({ metrics: result.metrics, memo: result.memo });
    } catch (err) {
      setError('Analysis failed. Check that the backend server and ANTHROPIC_API_KEY are configured.');
    } finally {
      setLoading(false);
    }
  };

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="mx-auto max-w-7xl px-6 py-16 text-slate-500">Loading property...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm text-slate-500 hover:text-primary-700">
          <ArrowLeft className="h-4 w-4" /> Back to listings
        </Link>

        <div className="mb-8">
          <p className="text-xs font-medium uppercase tracking-wide text-primary-600">{property.type}</p>
          <h1 className="text-2xl font-bold text-slate-900">{property.title}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5" /> {property.location} &middot; {property.bedrooms}BR / {property.bathrooms}Bath &middot; {property.sizeSqft.toLocaleString()} sqft
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AnalysisForm onSubmit={handleAnalyze} loading={loading} />
          <div className="space-y-6">
            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>
            )}
            {analysisResult ? (
              <>
                <Charts metrics={analysisResult.metrics} />
                <MemoDisplay memo={analysisResult.memo} />
              </>
            ) : !error && (
              <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-dashed border-slate-300 p-12 text-center text-sm text-slate-400">
                Set your assumptions and run the analysis to see cashflow metrics and an AI-generated memo.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
