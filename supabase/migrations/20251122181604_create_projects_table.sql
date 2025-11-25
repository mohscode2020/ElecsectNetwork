/*
  # Create Projects Management Table

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text) - Project name
      - `category` (text) - MEP Engineering, Telecommunications, etc.
      - `location` (text) - Project location
      - `year` (integer) - Year completed
      - `description` (text) - Full project description
      - `images` (jsonb) - Array of image URLs
      - `videos` (jsonb) - Array of video URLs
      - `featured` (boolean) - Whether to show on homepage
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `projects` table
    - Add policy for public read access (all projects are public)
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  year integer,
  description text,
  images jsonb DEFAULT '[]'::jsonb,
  videos jsonb DEFAULT '[]'::jsonb,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are public"
  ON projects
  FOR SELECT
  TO public
  USING (true);

INSERT INTO projects (title, category, location, year, description, featured) VALUES
  ('Commercial MEP Installation', 'MEP Engineering', 'Accra, Ghana', 2024, 'Complete mechanical, electrical and plumbing systems installation for commercial complex', true),
  ('Fiber Optic Network Deployment', 'Telecommunications', 'Lagos, Nigeria', 2024, 'High-speed fiber optic network infrastructure deployment', true),
  ('Solar Power Installation', 'Renewable Energy', 'Kumasi, Ghana', 2024, 'Large-scale solar PV system installation for commercial use', true),
  ('CCTV Security System', 'Security Systems', 'Abuja, Nigeria', 2024, 'Comprehensive CCTV surveillance and access control system', true),
  ('Electrical Testing & Commissioning', 'Electrical', 'Tema, Ghana', 2024, 'Complete electrical testing, auditing and commissioning', true),
  ('Industrial Building Construction', 'Construction', 'Port Harcourt, Nigeria', 2024, 'Full-scale industrial building construction and MEP integration', true);
