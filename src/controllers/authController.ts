import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

const signToken = (id: string, email: string): string =>
  jwt.sign({ id, email }, process.env.JWT_SECRET as string, { expiresIn: '7d' });

// POST /api/auth/login
export const login = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body as { email: string; password: string };

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password are required' });
    return;
  }

  const admin = await Admin.findOne({ email });
  if (!admin) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  const token = signToken(admin.id, admin.email);
  res.json({ token, email: admin.email });
};

// GET /api/auth/me — verify token is still valid
export const getMe = async (req: Request, res: Response): Promise<void> => {
  res.json({ message: 'Authenticated' });
};