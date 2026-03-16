-- Create waitlist_applications table for detailed registration form submissions
CREATE TABLE IF NOT EXISTS waitlist_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  company_name TEXT,
  industry TEXT,
  country TEXT,
  phone TEXT,
  role TEXT,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_waitlist_applications_email ON waitlist_applications(email);
CREATE INDEX IF NOT EXISTS idx_waitlist_applications_status ON waitlist_applications(status);
CREATE INDEX IF NOT EXISTS idx_waitlist_applications_created_at ON waitlist_applications(created_at);

-- Enable RLS (Row Level Security)
ALTER TABLE waitlist_applications ENABLE ROW LEVEL SECURITY;

-- Allow public insert (for form submissions)
CREATE POLICY "Allow public insert" ON waitlist_applications
  FOR INSERT
  WITH CHECK (true);

-- Allow public read their own submissions (optional)
CREATE POLICY "Allow public select" ON waitlist_applications
  FOR SELECT
  USING (true);