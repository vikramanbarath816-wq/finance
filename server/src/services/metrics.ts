import { Property } from '@prisma/client';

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

export function calculateMetrics(property: Property, input: AnalysisInput): MetricsResult {
  const comps: number[] = JSON.parse(property.compsPsqft);
  const avgCompPsqft = comps.reduce((a, b) => a + b, 0) / comps.length;
  const annualRent = property.monthlyRent * 12;
  const price = property.price;
  const sqft = property.sizeSqft;

  const rentalYield = (annualRent / price) * 100;
  const pricePerSqft = price / sqft;
  const capRate = ((annualRent * (1 - input.expenseRatio / 100)) / price) * 100;

  const downPayment = price * (input.downPaymentPct / 100);
  const loanAmount = price - downPayment;
  const monthlyRate = input.mortgageRate / 100 / 12;
  const totalPayments = input.loanYears * 12;
  const monthlyMortgage = loanAmount *
    (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) /
    (Math.pow(1 + monthlyRate, totalPayments) - 1);

  const monthlyExpenses = (annualRent * (input.expenseRatio / 100)) / 12;
  const netMonthlyCashflow = property.monthlyRent - monthlyMortgage - monthlyExpenses;
  const totalCashInvested = downPayment;

  const projections: number[] = [];
  let currentPrice = price;
  let cumulativeCashflow = 0;
  for (let year = 1; year <= 10; year++) {
    currentPrice *= (1 + input.appreciationRate / 100);
    cumulativeCashflow += netMonthlyCashflow * 12;
    const equity = currentPrice - loanAmount;
    const totalReturn = equity + cumulativeCashflow - totalCashInvested;
    const roi = (totalReturn / totalCashInvested) * 100;
    projections.push(roi);
  }

  return {
    rentalYield,
    pricePerSqft,
    avgCompPsqft,
    capRate,
    monthlyMortgage,
    netMonthlyCashflow,
    totalCashInvested,
    fiveYearRoi: projections[4],
    tenYearRoi: projections[9],
    projections,
  };
}
