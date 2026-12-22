import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database';

export type UserRole = 'ADMIN' | 'RECRUITER';
interface UserAttributes {
  id: number; name: string; email: string; password: string;
  role: UserRole; isActive: boolean;
}
type UserCreationAttributes = Optional<UserAttributes, 'id' | 'role' | 'isActive'>;

export class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  declare id: number;
  declare name: string;
  declare email: string;
  declare password: string;
  declare role: UserRole;
  declare isActive: boolean;
}

User.init({
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
  password: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.STRING(20), allowNull: false, defaultValue: 'RECRUITER' },
  isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true }
}, { sequelize, tableName: 'Users', timestamps: true, createdAt: 'createdAt', updatedAt: 'updatedAt' });
