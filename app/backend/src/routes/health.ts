import { Router, type Request, type Response } from 'express';
import { isDatabaseReady } from '../db.js';

export const healthRouter = Router();

healthRouter.get('/live', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

healthRouter.get('/ready', async (_req: Request, res: Response) => {
  const dbReady = await isDatabaseReady();

  res.status(dbReady ? 200 : 503).json({
    status: dbReady ? 'ok' : 'unavailable',
    checks: { database: dbReady ? 'up' : 'down' },
  });
});
