import { Candidate } from './Candidate';
import { Skill } from './Skill';
import { CandidateSkill } from './CandidateSkill';

Candidate.belongsToMany(Skill, { through: CandidateSkill, foreignKey: 'candidateId', otherKey: 'skillId', as: 'skills' });
Skill.belongsToMany(Candidate, { through: CandidateSkill, foreignKey: 'skillId', otherKey: 'candidateId', as: 'candidates' });
CandidateSkill.belongsTo(Candidate, { foreignKey: 'candidateId' });
CandidateSkill.belongsTo(Skill, { foreignKey: 'skillId' });
