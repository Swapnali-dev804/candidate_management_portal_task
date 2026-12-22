import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Candidate extends Model {
  declare id: number;
  declare firstName: string;
  declare lastName: string;
  declare email: string;
  declare phone: string;
  declare experience: number;
  declare currentCompany: string | null;
  declare status: 'ACTIVE' | 'INACTIVE' | 'SHORTLISTED' | 'REJECTED';
}

Candidate.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  firstName: { type: DataTypes.STRING(100), allowNull: false },
  lastName: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  phone: { type: DataTypes.STRING(20), allowNull: false },
  experience: { type: DataTypes.DECIMAL(4, 1), allowNull: false },
  currentCompany: { type: DataTypes.STRING(150), allowNull: true },
  status: { type: DataTypes.STRING(30), allowNull: false, defaultValue: 'ACTIVE' }
}, { sequelize, tableName: 'Candidates', timestamps: true, createdAt: 'createdAt', updatedAt: 'updatedAt', indexes: [{ fields: ['status'] }] });
