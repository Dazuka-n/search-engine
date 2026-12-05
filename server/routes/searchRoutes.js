import { Router } from 'express';
import { toolsRepository } from '../db/toolsRepository.js';
import { searchTools } from '../services/searchService.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const q = String(req.query.q ?? '');
    const category = String(req.query.category ?? 'All');
    const pricing = String(req.query.pricing ?? 'All');
    const sort = String(req.query.sort ?? 'relevance');

    const allTools = toolsRepository.findAll();
    const { results, intent } = searchTools(allTools, q, { category, pricing, sort });
    const categories = toolsRepository.getCategoryStats();

    res.json({
      query: q,
      total: results.length,
      totalIndexed: allTools.length,
      intent,
      categories,
      results
    });
  })
);

export default router;
