export interface Property {
  id: number;
  title: string;
  location: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqft: number;
  price: number;
  monthlyRent: number;
  lat: number;
  lng: number;
  compsPsqft: string;
}

export interface AnalysisInput {
  downPaymentPct: number;
  mortgageRate: number;
  loanYears: number;
  appreciationRate: number;
  expenseRatio: number;
}

export interface MetricsResult {
  rentalYield: number;
  pricePerSqft: number;
  avgCompPsqft: number;
  capRate: number;
  monthlyMortgage: number;
  netMonthlyCashflow: number;
  totalCashInvested: number;
  fiveYearRoi: number;
  tenYearRoi: number;
  projections: number[];
}

export interface Analysis {
  id: string;
  propertyId: number;
  property: Property;
  downPaymentPct: number;
  mortgageRate: number;
  loanYears: number;
  appreciationRate: number;
  expenseRatio: number;
  metrics: MetricsResult;
  memo: string;
  createdAt: string;
}
