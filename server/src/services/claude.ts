import Anthropic from '@anthropic-ai/sdk';
import { Property } from '@prisma/client';
import { AnalysisInput, MetricsResult } from './metrics';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function generateMemo(
  property: Property,
  input: AnalysisInput,
  metrics: MetricsResult
): Promise<string> {
  const prompt = `You are a senior real estate investment analyst at a Dubai-based advisory firm. Write a concise, professional investment memorandum for a client considering this property. Use plain English. Include the following sections:

**Executive Summary**
Summarize the investment thesis in 2-3 sentences.

**Property Overview**
- ${property.title}, ${property.location}
- Type: ${property.type}, ${property.bedrooms}BR, ${property.bathrooms}Bath
- Size: ${property.sizeSqft} sqft
- Asking Price: AED ${property.price.toLocaleString()}
- Monthly Rent: AED ${property.monthlyRent.toLocaleString()}

**Financial Analysis**
- Rental Yield: ${metrics.rentalYield.toFixed(2)}%
- Price per sqft: AED ${metrics.pricePerSqft.toFixed(0)} (area avg: AED ${metrics.avgCompPsqft.toFixed(0)})
- Cap Rate: ${metrics.capRate.toFixed(2)}%
- With ${input.downPaymentPct}% down payment, ${input.mortgageRate}% interest, ${input.loanYears}-year loan:
  - Monthly Mortgage: AED ${metrics.monthlyMortgage.toFixed(0)}
  - Net Monthly Cashflow: AED ${metrics.netMonthlyCashflow.toFixed(0)}
- Projected 5-year ROI on cash invested: ${metrics.fiveYearRoi.toFixed(1)}%
- 10-year ROI: ${metrics.tenYearRoi.toFixed(1)}%

**Market Context**
Briefly note why this Dubai submarket is attractive (e.g., high rental demand, upcoming infrastructure, price appreciation trend). Use your knowledge.

**Risks & Mitigants**
List 2-3 key risks (e.g., oversupply, interest rate changes) and how the investor might mitigate them.

**Recommendation**
Provide a clear Buy/Hold/Pass recommendation with rationale, referencing the client's likely profile (income-focused vs. growth-focused).

Keep the memo under 350 words. Avoid markdown except section headers.`;

  const msg = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 600,
    messages: [{ role: 'user', content: prompt }],
  });

  const block = msg.content[0];
  return block.type === 'text' ? block.text : '';
}
