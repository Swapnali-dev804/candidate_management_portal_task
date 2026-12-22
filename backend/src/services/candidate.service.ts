import { Op, WhereOptions } from 'sequelize';
import { sequelize } from '../config/database';
import { Candidate } from '../models/Candidate';
import { Skill } from '../models/Skill';
import { CandidateSkill } from '../models/CandidateSkill';
import { CandidateInput } from '../validators/candidate.validator';

async function validateSkills(skillIdsInput: number[], transaction: any) {
  const skillIds = [...new Set(skillIdsInput)];
  const skills = await Skill.findAll({ where: { id: { [Op.in]: skillIds } }, transaction });
  if (skills.length !== skillIds.length) throw new Error('One or more skills do not exist');
  return skillIds;
}

export async function createCandidate(data: CandidateInput) {
  return sequelize.transaction(async transaction => {
    const skillIds = await validateSkills(data.skillIds, transaction);
    const candidate = await Candidate.create({
      firstName: data.firstName, lastName: data.lastName, email: data.email,
      phone: data.phone, experience: data.experience,
      currentCompany: data.currentCompany ?? null, status: data.status
    }, { transaction });
    await CandidateSkill.bulkCreate(skillIds.map(skillId => ({ candidateId: candidate.id, skillId })), { transaction });
    return Candidate.findByPk(candidate.id, { include: [{ model: Skill, as: 'skills', through: { attributes: [] } }], transaction });
  });
}

export interface CandidateFilters {
  page: number; limit: number; search?: string; status?: string; skill?: string;
  sortBy: string; order: 'ASC' | 'DESC';
}

export async function getCandidates(filters: CandidateFilters) {
  const where: WhereOptions = {};
  if (filters.status) where.status = filters.status;
  if (filters.search) {
    where[Op.or] = [
      { firstName: { [Op.like]: `%${filters.search}%` } },
      { lastName: { [Op.like]: `%${filters.search}%` } },
      { email: { [Op.like]: `%${filters.search}%` } }
    ];
  }
  const allowed = ['createdAt', 'firstName', 'lastName', 'experience', 'status'];
  const sortBy = allowed.includes(filters.sortBy) ? filters.sortBy : 'createdAt';
  const include: any = { model: Skill, as: 'skills', attributes: ['id', 'name'], through: { attributes: [] } };
  if (filters.skill) {
    include.where = { name: { [Op.like]: `%${filters.skill}%` } };
    include.required = true;
  }
  const { rows, count } = await Candidate.findAndCountAll({
    where, include: [include], limit: filters.limit, offset: (filters.page - 1) * filters.limit,
    order: [[sortBy, filters.order]], distinct: true
  });
  return { data: rows, pagination: { totalItems: count, totalPages: Math.ceil(count / filters.limit), currentPage: filters.page, pageSize: filters.limit } };
}

export async function getCandidateById(id: number) {
  const candidate = await Candidate.findByPk(id, {
    include: [{ model: Skill, as: 'skills', attributes: ['id', 'name'], through: { attributes: [] } }]
  });
  if (!candidate) throw new Error('Candidate not found');
  return candidate;
}

export async function updateCandidate(id: number, data: CandidateInput) {
  return sequelize.transaction(async transaction => {
    const candidate = await Candidate.findByPk(id, { transaction });
    if (!candidate) throw new Error('Candidate not found');
    const skillIds = await validateSkills(data.skillIds, transaction);
    await candidate.update({
      firstName: data.firstName, lastName: data.lastName, email: data.email,
      phone: data.phone, experience: data.experience,
      currentCompany: data.currentCompany ?? null, status: data.status
    }, { transaction });
    await CandidateSkill.destroy({ where: { candidateId: id }, transaction });
    await CandidateSkill.bulkCreate(skillIds.map(skillId => ({ candidateId: id, skillId })), { transaction });
    return Candidate.findByPk(id, { include: [{ model: Skill, as: 'skills', through: { attributes: [] } }], transaction });
  });
}

export async function deleteCandidate(id: number) {
  const candidate = await Candidate.findByPk(id);
  if (!candidate) throw new Error('Candidate not found');
  await candidate.destroy();
}
