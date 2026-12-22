import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class CandidateSkill extends Model {
  declare id: number;
  declare candidateId: number;
  declare skillId: number;
}

CandidateSkill.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  candidateId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Candidates', key: 'id' }, onDelete: 'CASCADE' },
  skillId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Skills', key: 'id' }, onDelete: 'CASCADE' }
}, { sequelize, tableName: 'CandidateSkills', timestamps: false, indexes: [{ unique: true, fields: ['candidateId', 'skillId'] }, { fields: ['skillId'] }] });
