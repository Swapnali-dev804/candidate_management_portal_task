import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';

export class Skill extends Model {
  declare id: number;
  declare name: string;
}

Skill.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true }
}, { sequelize, tableName: 'Skills', timestamps: true, createdAt: 'createdAt', updatedAt: 'updatedAt' });
