import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id: string) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretjwtkey', { expiresIn: '1h' });
};

export const registerUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400).json({ message: 'Lütfen tüm alanları doldurun.' });
    return;
  }

  try {
    const userExists = await User.findOne({ email });

    if (userExists) {
      res.status(400).json({ message: 'Bu e-posta adresiyle zaten bir kullanıcı mevcut.' });
      return;
    }

    // Password hashing is handled in User model pre-save middleware
    const user = await User.create({
      name,
      email,
      password,
      role: 'customer',
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id.toString()),
      });
    } else {
      res.status(400).json({ message: 'Geçersiz kullanıcı verileri.' });
    }
  } catch (error: any) {
    console.error(`Kullanıcı kaydı sırasında hata oluştu: ${error.message}`);
    res.status(500).json({ message: 'Kullanıcı kaydı sırasında sunucu hatası oluştu.' });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({ message: 'Lütfen tüm alanları doldurun.' });
    return;
  }

  try {
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      res.status(401).json({ message: 'Geçersiz e-posta veya parola.' });
      return;
    }

    const isMatch = await user.comparePassword(password);

    if (isMatch) {
      res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id.toString()),
      });
    } else {
      res.status(401).json({ message: 'Geçersiz e-posta veya parola.' });
    }
  } catch (error: any) {
    console.error(`Kullanıcı girişi sırasında hata oluştu: ${error.message}`);
    res.status(500).json({ message: 'Kullanıcı girişi sırasında sunucu hatası oluştu.' });
  }
};
