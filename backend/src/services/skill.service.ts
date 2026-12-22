import { Skill } from '../models/Skill';

export const getAllSkills = () => Skill.findAll({ attributes: ['id', 'name'], order: [['name', 'ASC']] });

export async function createSkill(name: string) {
  const existing = await Skill.findOne({ where: { name } });
  if (existing) throw new Error('Skill already exists');
  return Skill.create({ name });
}
