import Database from 'better-sqlite3';
import { join } from 'path';

const db = new Database('keys.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    key_value TEXT UNIQUE NOT NULL,
    plan_type TEXT NOT NULL,
    duration_days INTEGER NOT NULL,
    status TEXT DEFAULT 'ACTIVE', -- ACTIVE, USED, EXPIRED
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    used_at DATETIME,
    user_email TEXT
  )
`);

export interface Key {
  id: number;
  key_value: string;
  plan_type: string;
  duration_days: number;
  status: string;
  created_at: string;
  used_at?: string;
  user_email?: string;
}

export const generateKey = (planType: string, durationDays: number): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let key = 'RA-';
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (i < 3) key += '-';
  }
  
  const stmt = db.prepare('INSERT INTO keys (key_value, plan_type, duration_days) VALUES (?, ?, ?)');
  stmt.run(key, planType, durationDays);
  return key;
};

export const listKeys = (): Key[] => {
  return db.prepare('SELECT * FROM keys ORDER BY created_at DESC').all() as Key[];
};

export const redeemKey = (keyValue: string, userEmail: string): Key | null => {
  const key = db.prepare('SELECT * FROM keys WHERE key_value = ? AND status = "ACTIVE"').get(keyValue) as Key | undefined;
  
  if (!key) return null;
  
  const stmt = db.prepare('UPDATE keys SET status = "USED", used_at = CURRENT_TIMESTAMP, user_email = ? WHERE id = ?');
  stmt.run(userEmail, key.id);
  
  return { ...key, status: 'USED', user_email: userEmail };
};

export const deleteKey = (id: number) => {
  db.prepare('DELETE FROM keys WHERE id = ?').run(id);
};
