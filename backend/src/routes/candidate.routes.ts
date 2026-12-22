import { Router } from 'express';
import { addCandidate, editCandidate, getCandidate, listCandidates, removeCandidate } from '../controllers/candidate.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/role.middleware';
import { validate } from '../validators/validate.middleware';
import { candidateSchema } from '../validators/candidate.validator';

const router = Router();
router.get('/', listCandidates);
router.get('/:id', getCandidate);
router.post('/', authenticate, authorize('ADMIN', 'RECRUITER'), validate(candidateSchema), addCandidate);
router.put('/:id', authenticate, authorize('ADMIN', 'RECRUITER'), validate(candidateSchema), editCandidate);
router.delete('/:id', authenticate, authorize('ADMIN'), removeCandidate);
export default router;
