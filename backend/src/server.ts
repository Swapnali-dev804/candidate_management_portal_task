import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import './models/User';
import './models/Candidate';
import './models/Skill';
import './models/CandidateSkill';
import './models/associations';
import authRoutes from './routes/auth.routes';
import candidateRoutes from './routes/candidate.routes';
import skillRoutes from './routes/skill.routes';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:4200' }));
app.use(express.json());
app.get('/health', (_req, res) => res.json({ success: true, message: 'API is running' }));
app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidateRoutes);
app.use('/api/skills', skillRoutes);

const port = Number(process.env.PORT || 4000);
connectDatabase()
  .then(() => app.listen(port, () => console.log(`Server running on http://localhost:${port}`)))
  .catch(error => { console.error('Unable to start server:', error); process.exit(1); });
