import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/auth.routes.js';
import storyRoutes from './routes/stories.routes.js';
import testimonyRoutes from './routes/testimonies.routes.js';
import playthroughRoutes from './routes/playthroughs.routes.js';

export const prisma = new PrismaClient();
const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN ?? 'http://localhost:5173' }));
app.use(express.json({ limit: '100kb' }));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/stories', storyRoutes);
app.use('/api/testimonies', testimonyRoutes);
app.use('/api/playthroughs', playthroughRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.name === 'ZodError' ? 400 : err.code === 'P2002' ? 409 : err.code === 'P2025' ? 404 : (err.status ?? 500);
  res.status(status).json({ error: status === 500 ? 'Greška na serveru.' : (err.message ?? 'Neispravan zahtjev.') });
});
const port = Number(process.env.PORT ?? 4000);
app.listen(port, () => console.log(`API sluša na http://localhost:${port}`));




