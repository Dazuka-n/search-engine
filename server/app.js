import express from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './config/env.js';
import { toolsRepository } from './db/toolsRepository.js';
import searchRoutes from './routes/searchRoutes.js';
import toolsRoutes from './routes/toolsRoutes.js';
import suggestionsRoutes from './routes/suggestionsRoutes.js';
import { errorHandler, notFoundMiddleware } from './middleware/errorHandler.js';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '256kb' }));

  // API Routes
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      toolCount: toolsRepository.count(),
      env: env.nodeEnv
    });
  });

  app.use('/api/search', searchRoutes);
  app.use('/api/tools', toolsRoutes);
  app.use('/api/suggestions', suggestionsRoutes);

  // Serve built React frontend in production / unified mode
  if (fs.existsSync(env.clientDistDir)) {
    app.use(express.static(env.clientDistDir));
    app.get(/^(?!\/api).*/, (_req, res) => {
      res.sendFile(path.join(env.clientDistDir, 'index.html'));
    });
  }

  app.use(notFoundMiddleware);
  app.use(errorHandler);

  return app;
}
