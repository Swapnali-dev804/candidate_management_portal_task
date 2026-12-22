import { Request, Response } from 'express';
import { loginUser } from '../services/auth.service';

export async function login(req: Request, res: Response) {
  try {
    const result = await loginUser(req.body.email, req.body.password);
    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    if (error instanceof Error && error.message === 'Invalid email or password') {
      return res.status(401).json({ success: false, message: error.message });
    }
    console.error(error);
    return res.status(500).json({ success: false, message: 'Login failed' });
  }
}
