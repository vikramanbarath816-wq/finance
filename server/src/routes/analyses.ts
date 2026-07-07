import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { calculateMetrics } from '../services/metrics';
import { generateMemo } from '../services/claude';
import { z } from 'zod';

const prisma = new PrismaClient();
const router = Router();

const analysisSchema = z.object({
  propertyId: z.number(),
  downPaymentPct: z.number().min(0).max(100).default(25),
  mortgageRate: z.number().min(0).max(20).default(5.0),
  loanYears: z.number().int().min(1).max(30).default(25),
  appreciationRate: z.number().min(0).max(20).default(3.0),
  expenseRatio: z.number().min(0).max(50).default(10),
});

router.post('/', async (req: Request, res: Response) => {
  try {
    const input = analysisSchema.parse(req.body);
    const property = await prisma.property.findUnique({ where: { id: input.propertyId } });
    if (!property) return res.status(404).json({ error: 'Property not found' });

    const metrics = calculateMetrics(property, input);
    const memo = await generateMemo(property, input, metrics);

    const analysis = await prisma.analysis.create({
      data: {
        propertyId: input.propertyId,
        downPaymentPct: input.downPaymentPct,
        mortgageRate: input.mortgageRate,
        loanYears: input.loanYears,
        appreciationRate: input.appreciationRate,
        expenseRatio: input.expenseRatio,
        metrics: JSON.stringify(metrics),
        memo,
      },
    });

    res.json({ ...analysis, metrics: JSON.parse(analysis.metrics) });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors });
    }
    console.error(err);
    res.status(500).json({ error: 'Analysis failed' });
  }
});

router.get('/', async (_req: Request, res: Response) => {
  try {
    const analyses = await prisma.analysis.findMany({
      include: { property: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(analyses.map(a => ({ ...a, metrics: JSON.parse(a.metrics) })));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch analyses' });
  }
});

router.delete('/:id', async (req: Request, res: Response) => {
  try {
    await prisma.analysis.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete analysis' });
  }
});

export default router;
