import { Request, Response } from 'express';
import { UniqueConstraintError } from 'sequelize';
import * as service from '../services/candidate.service';

const handleError = (error: unknown, res: Response) => {
  if (error instanceof Error && error.message === 'Candidate not found') {
    return res.status(404).json({ success: false, message: error.message });
  }
  if (error instanceof Error && error.message === 'One or more skills do not exist') {
    return res.status(400).json({ success: false, message: error.message });
  }
  if (error instanceof UniqueConstraintError) {
    return res.status(409).json({ success: false, message: 'Candidate email already exists' });
  }
  console.error(error);
  return res.status(500).json({ success: false, message: 'Candidate operation failed' });
};

export async function listCandidates(req: Request, res: Response) {
  try {
    const positiveInt = (value: unknown, fallback: number) => {
      const parsed = Number(value);
      return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
    };
    const page = positiveInt(req.query.page, 1);
    const limit = Math.min(100, positiveInt(req.query.limit, 10));
    const stringParam = (value: unknown) => typeof value === 'string' ? value : undefined;
    const result = await service.getCandidates({
      page, limit, search: stringParam(req.query.search), status: stringParam(req.query.status),
      skill: stringParam(req.query.skill), sortBy: stringParam(req.query.sortBy) || 'createdAt',
      order: req.query.order === 'ASC' ? 'ASC' : 'DESC'
    });
    return res.json({ success: true, ...result });
  } catch (error) { return handleError(error, res); }
}

export async function getCandidate(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ success: false, message: 'Invalid candidate ID' });
  try { return res.json({ success: true, data: await service.getCandidateById(id) }); }
  catch (error) { return handleError(error, res); }
}

export async function addCandidate(req: Request, res: Response) {
  try { return res.status(201).json({ success: true, message: 'Candidate created', data: await service.createCandidate(req.body) }); }
  catch (error) { return handleError(error, res); }
}

export async function editCandidate(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ success: false, message: 'Invalid candidate ID' });
  try { return res.json({ success: true, message: 'Candidate updated', data: await service.updateCandidate(id, req.body) }); }
  catch (error) { return handleError(error, res); }
}

export async function removeCandidate(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) return res.status(400).json({ success: false, message: 'Invalid candidate ID' });
  try { await service.deleteCandidate(id); return res.json({ success: true, message: 'Candidate deleted' }); }
  catch (error) { return handleError(error, res); }
}
