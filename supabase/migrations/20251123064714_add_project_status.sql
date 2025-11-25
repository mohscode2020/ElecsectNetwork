/*
  # Add Project Status and Gallery Support

  1. Modified Tables
    - `projects`
      - Add `status` column (completed, ongoing)
      - Add `gallery_id` column for grouping gallery items
      - Add `display_on_homepage` column (boolean)

  2. New Tables
    - `project_gallery`
      - `id` (uuid, primary key)
      - `project_id` (uuid, foreign key)
      - `title` (text)
      - `description` (text)
      - `media` (jsonb) - array of image/video URLs
      - `display_order` (integer)
      - `created_at` (timestamp)

  3. Security
    - Enable RLS on `project_gallery` table
    - Add public read policy
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'status'
  ) THEN
    ALTER TABLE projects ADD COLUMN status text DEFAULT 'completed' CHECK (status IN ('completed', 'ongoing'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'display_on_homepage'
  ) THEN
    ALTER TABLE projects ADD COLUMN display_on_homepage boolean DEFAULT false;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'projects' AND column_name = 'gallery_id'
  ) THEN
    ALTER TABLE projects ADD COLUMN gallery_id text;
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS project_gallery (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  media jsonb DEFAULT '[]'::jsonb,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE project_gallery ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Gallery items are public"
  ON project_gallery
  FOR SELECT
  TO public
  USING (true);

UPDATE projects SET display_on_homepage = featured;
UPDATE projects SET status = 'completed';
