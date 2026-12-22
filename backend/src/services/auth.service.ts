import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';

export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ where: { email, isActive: true } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error('Invalid email or password');
  }
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET is not configured');
  const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: process.env.JWT_EXPIRES_IN || '1h' } as jwt.SignOptions);
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
}
