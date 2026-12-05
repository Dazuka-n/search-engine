import { Router } from 'express';
import { toolsRepository } from '../db/toolsRepository.js';
import { asyncHandler, NotFoundError, ValidationError } from '../middleware/errorHandler.js';
import { validateCreateToolBody } from '../middleware/validate.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const tools = toolsRepository.findAll();
    res.json({ total: tools.length, results: tools });
  })
);

router.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new ValidationError('Tool ID must be a positive integer.');
    }
    const tool = toolsRepository.findById(id);
    if (!tool) {
      throw new NotFoundError(`Tool with ID ${id} not found.`);
    }
    res.json(tool);
  })
);

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const payload = validateCreateToolBody(req.body);
    const created = toolsRepository.create(payload);
    res.status(201).json(created);
  })
);

router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new ValidationError('Tool ID must be a positive integer.');
    }
    const deleted = toolsRepository.delete(id);
    if (!deleted) {
      throw new NotFoundError(`Tool with ID ${id} not found.`);
    }
    res.json({ deleted: true, id });
  })
);

export default router;
