const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export async function fetchProperties(filters?: Record<string, string>) {
  const params = new URLSearchParams(filters);
  const res = await fetch(`${API_BASE}/properties?${params}`);
  if (!res.ok) throw new Error('Failed to fetch properties');
  return res.json();
}

export async function fetchProperty(id: number) {
  const res = await fetch(`${API_BASE}/properties/${id}`);
  if (!res.ok) throw new Error('Property not found');
  return res.json();
}

export async function createAnalysis(data: {
  propertyId: number;
  downPaymentPct: number;
  mortgageRate: number;
  loanYears: number;
  appreciationRate: number;
  expenseRatio: number;
}) {
  const res = await fetch(`${API_BASE}/analyses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Analysis failed');
  return res.json();
}

export async function fetchAnalyses() {
  const res = await fetch(`${API_BASE}/analyses`);
  if (!res.ok) throw new Error('Failed to fetch analyses');
  return res.json();
}

export async function deleteAnalysis(id: string) {
  await fetch(`${API_BASE}/analyses/${id}`, { method: 'DELETE' });
}
