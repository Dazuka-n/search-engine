import { Router } from 'express';
import { toolsRepository } from '../db/toolsRepository.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { validateSuggestionBody } from '../middleware/validate.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const suggestions = toolsRepository.listSuggestions();
    res.json({ total: suggestions.length, results: suggestions });
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const payload = validateSuggestionBody(req.body);
    const created = toolsRepository.createSuggestion(payload);
    res.status(201).json(created);
  })
);

export default router;
