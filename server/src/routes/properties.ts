import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const { location, type, minPrice, maxPrice, bedrooms } = req.query;
    const where: any = {};
    if (location) where.location = { contains: location as string };
    if (type) where.type = type;
    if (bedrooms) where.bedrooms = Number(bedrooms);
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = Number(minPrice);
      if (maxPrice) where.price.lte = Number(maxPrice);
    }
    const properties = await prisma.property.findMany({ where });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch properties' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const property = await prisma.property.findUnique({ where: { id: Number(req.params.id) } });
    if (!property) return res.status(404).json({ error: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch property' });
  }
});

export default router;
