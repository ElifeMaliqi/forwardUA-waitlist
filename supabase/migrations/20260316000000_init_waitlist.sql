-- Create users_waitlist table
CREATE TABLE IF NOT EXISTS users_waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_waitlist_email ON users_waitlist(email);

-- Enable RLS (Row Level Security)
ALTER TABLE users_waitlist ENABLE ROW LEVEL SECURITY;

-- Allow public insert (for signup)
CREATE POLICY "Allow public insert" ON users_waitlist
  FOR INSERT
  WITH CHECK (true);

-- Allow public read (optional)
CREATE POLICY "Allow public read" ON users_waitlist
  FOR SELECT
  USING (true);
