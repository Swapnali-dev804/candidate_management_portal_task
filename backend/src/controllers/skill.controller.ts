import { Request, Response } from 'express';
import { UniqueConstraintError } from 'sequelize';
import { createSkill, getAllSkills } from '../services/skill.service';

export async function listSkills(_req: Request, res: Response) {
  try { return res.json({ success: true, data: await getAllSkills() }); }
  catch (error) { console.error(error); return res.status(500).json({ success: false, message: 'Failed to fetch skills' }); }
}
export async function addSkill(req: Request, res: Response) {
  try { return res.status(201).json({ success: true, data: await createSkill(req.body.name) }); }
  catch (error) {
    if (error instanceof Error && error.message === 'Skill already exists' || error instanceof UniqueConstraintError) {
      return res.status(409).json({ success: false, message: 'Skill already exists' });
    }
    console.error(error); return res.status(500).json({ success: false, message: 'Failed to create skill' });
  }
}
