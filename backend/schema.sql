-- Supabase SQL Schema for Ananta Interiors
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor)

-- Create the enquiries table
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  space_type TEXT NOT NULL,
  message TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

-- Allow inserts from anonymous users (for the public form)
CREATE POLICY "Allow anonymous inserts"
  ON enquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users to read all enquiries (for admin dashboard)
CREATE POLICY "Allow authenticated reads"
  ON enquiries
  FOR SELECT
  TO authenticated
  USING (true);
