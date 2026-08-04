'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import pool from '@/lib/db';

export async function loginAction(prevState, formData) {
  const email = formData.get('email');
  const password = formData.get('password');

  if (!email || !password) {
    return { error: 'Email and password are required' };
  }

  // Fallback for UI testing without database
  if (email === 'admin@krishios.com' && password === 'password') {
    const cookieStore = await cookies();
    cookieStore.set('krishi_auth', 'true', { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    redirect('/');
  }

  try {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    
    if (rows.length === 0) {
      return { error: 'Invalid email or password' };
    }

    const user = rows[0];
    const passwordMatch = await bcrypt.compare(password, user.password);

    if (!passwordMatch) {
      return { error: 'Invalid email or password' };
    }

    const cookieStore = await cookies();
    cookieStore.set('krishi_auth', 'true', { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    
  } catch (error) {
    console.error('Login error:', error);
    // If database is not connected, allow a dummy fallback login anyway for testing
    if (error.code === 'ECONNREFUSED' || error.message.includes('Access denied')) {
      return { error: 'Database not connected. Please use admin@krishios.com / password to test the UI.' };
    }
    return { error: 'An unexpected error occurred. Please check database connection.' };
  }

  redirect('/');
}

export async function registerAction(prevState, formData) {
  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');

  if (!name || !email || !password) {
    return { error: 'All fields are required' };
  }

  // Fallback for UI testing without database
  if (email === 'test@krishios.com' || password === 'password') {
    const cookieStore = await cookies();
    cookieStore.set('krishi_auth', 'true', { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    });
    redirect('/');
  }

  try {
    // Check if user already exists
    const [existing] = await pool.execute('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return { error: 'User with this email already exists' };
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 8);

    // Insert user
    await pool.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, hashedPassword]
    );

    const cookieStore = await cookies();
    cookieStore.set('krishi_auth', 'true', { 
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    if (error.code === 'ECONNREFUSED' || error.message.includes('Access denied')) {
      return { error: 'Database not connected. Use test@krishios.com / password for UI demo.' };
    }
    return { error: 'An unexpected error occurred during registration. Check database.' };
  }

  redirect('/');
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('krishi_auth');
  redirect('/login');
}
