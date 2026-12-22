import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const required = ['DB_NAME', 'DB_USER', 'DB_PASSWORD', 'DB_HOST'];
for (const key of required) {
  if (!process.env[key]) throw new Error(`Missing environment variable: ${key}`);
}

export const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD!,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 1433),
    dialect: 'mssql',
    logging: false,
    dialectOptions: {
      options: {
        encrypt: process.env.DB_ENCRYPT === 'true',
        trustServerCertificate: process.env.NODE_ENV !== 'production'
      }
    },
    pool: { max: 5, min: 0, acquire: 30000, idle: 10000 }
  }
);

export async function connectDatabase(): Promise<void> {
  await sequelize.authenticate();
  console.log('SQL Server connected');
}
