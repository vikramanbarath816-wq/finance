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

  if (!process.env.ANTHROPIC_API_KEY) {
    return fallbackMemo(property, input, metrics);
  }

  try {
    const msg = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 600,
      messages: [{ role: 'user', content: prompt }],
    });

    const block = msg.content[0];
    return block.type === 'text' ? block.text : fallbackMemo(property, input, metrics);
  } catch (err) {
    return fallbackMemo(property, input, metrics);
  }
}

function fallbackMemo(property: Property, input: AnalysisInput, metrics: MetricsResult): string {
  const verdict = metrics.netMonthlyCashflow >= 0 && metrics.capRate >= 5 ? 'Buy' : 'Hold';
  return `Executive Summary
${property.title} in ${property.location} offers a ${metrics.rentalYield.toFixed(1)}% rental yield against a ${metrics.capRate.toFixed(1)}% cap rate, trading at AED ${metrics.pricePerSqft.toFixed(0)}/sqft versus an area average of AED ${metrics.avgCompPsqft.toFixed(0)}/sqft.

Property Overview
${property.title}, ${property.location} - ${property.type}, ${property.bedrooms}BR/${property.bathrooms}Bath, ${property.sizeSqft.toLocaleString()} sqft. Asking price AED ${property.price.toLocaleString()}, monthly rent AED ${property.monthlyRent.toLocaleString()}.

Financial Analysis
At ${input.downPaymentPct}% down and ${input.mortgageRate}% interest over ${input.loanYears} years, the monthly mortgage is AED ${metrics.monthlyMortgage.toFixed(0)}, leaving a net monthly cashflow of AED ${metrics.netMonthlyCashflow.toFixed(0)}. Projected ROI on cash invested reaches ${metrics.fiveYearRoi.toFixed(1)}% at year 5 and ${metrics.tenYearRoi.toFixed(1)}% at year 10, assuming ${input.appreciationRate}% annual appreciation.

Market Context
${property.location} continues to see steady rental demand from Dubai's expanding expat workforce and limited new supply in comparable unit types, supporting price resilience.

Risks & Mitigants
Interest rate increases would compress cashflow - consider a fixed-rate mortgage. Oversupply risk in new-build clusters can be mitigated by favoring established, amenity-rich communities like this one.

Recommendation
${verdict} - this deal suits ${metrics.rentalYield >= 6 ? 'income-focused' : 'growth-focused'} investors given the current yield and appreciation profile.

(Demo memo — set ANTHROPIC_API_KEY to generate live AI-written memos.)`;
}
