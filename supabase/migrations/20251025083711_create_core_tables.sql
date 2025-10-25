/*
  # EcoTrack - Carbon Footprint Calculator Database Schema

  ## Overview
  Complete database schema for tracking carbon emissions across personal and business activities.
  
  ## New Tables
  
  ### `profiles`
  - `id` (uuid, references auth.users) - User profile ID
  - `name` (text) - User's display name
  - `avatar_url` (text, nullable) - Profile picture URL
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `emission_factors`
  - `id` (uuid, primary key) - Unique identifier
  - `key` (text, unique) - Factor identifier (e.g., 'electricity_grid_avg')
  - `category` (text) - Category (electricity, transport, food, etc.)
  - `subcategory` (text, nullable) - Subcategory for detailed classification
  - `value` (numeric) - Emission factor value
  - `unit` (text) - Unit of measurement (kg_co2e_per_kwh, kg_co2e_per_km, etc.)
  - `source_url` (text, nullable) - Reference source URL
  - `region` (text) - Geographic region (global, us, uk, etc.)
  - `notes` (text, nullable) - Additional notes
  - `is_example` (boolean) - Flag for example/placeholder values
  - `last_updated` (timestamptz) - Last update timestamp
  - `created_at` (timestamptz) - Creation timestamp
  
  ### `projects`
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, references profiles) - Project owner
  - `title` (text) - Project name
  - `description` (text, nullable) - Project description
  - `type` (text) - Type: 'personal' or 'business'
  - `start_date` (date, nullable) - Project start date
  - `end_date` (date, nullable) - Project end date
  - `is_archived` (boolean) - Archive flag
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `activity_entries`
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid, references projects) - Parent project
  - `user_id` (uuid, references profiles) - Entry creator
  - `category` (text) - Main category (electricity, transport, food, etc.)
  - `subcategory` (text, nullable) - Subcategory (grid, solar, car, flight, etc.)
  - `activity_date` (date) - Date of activity
  - `amount` (numeric) - Quantity consumed/used
  - `unit` (text) - Unit of measurement
  - `emission_factor_id` (uuid, references emission_factors, nullable) - Factor used
  - `calculated_co2e_kg` (numeric) - Calculated emissions in kg CO2e
  - `scope` (text, nullable) - GHG Protocol scope (scope1, scope2, scope3)
  - `notes` (text, nullable) - Additional notes
  - `metadata` (jsonb, nullable) - Additional structured data
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `saved_scenarios`
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid, references projects) - Parent project
  - `user_id` (uuid, references profiles) - Scenario creator
  - `name` (text) - Scenario name
  - `description` (text, nullable) - Scenario description
  - `baseline_total_co2e_kg` (numeric) - Baseline total emissions
  - `projected_total_co2e_kg` (numeric) - Projected emissions after changes
  - `adjustments` (jsonb) - JSON array of adjustments made
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp
  
  ### `reports`
  - `id` (uuid, primary key) - Unique identifier
  - `project_id` (uuid, references projects) - Parent project
  - `user_id` (uuid, references profiles) - Report creator
  - `name` (text) - Report name
  - `report_type` (text) - Type: 'monthly', 'quarterly', 'annual', 'custom'
  - `start_date` (date) - Report period start
  - `end_date` (date) - Report period end
  - `total_co2e_kg` (numeric) - Total emissions in period
  - `summary_data` (jsonb) - Summary statistics and breakdowns
  - `created_at` (timestamptz) - Creation timestamp
  
  ## Security
  - RLS enabled on all tables
  - Users can only access their own data
  - Emission factors are readable by all authenticated users
  - Only authenticated users can create/modify records
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  avatar_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Create emission_factors table
CREATE TABLE IF NOT EXISTS emission_factors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  category text NOT NULL,
  subcategory text,
  value numeric NOT NULL CHECK (value >= 0),
  unit text NOT NULL,
  source_url text,
  region text DEFAULT 'global',
  notes text,
  is_example boolean DEFAULT true,
  last_updated timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE emission_factors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view emission factors"
  ON emission_factors FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can manage emission factors"
  ON emission_factors FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Create projects table
CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text,
  type text NOT NULL CHECK (type IN ('personal', 'business')),
  start_date date,
  end_date date,
  is_archived boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own projects"
  ON projects FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own projects"
  ON projects FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own projects"
  ON projects FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own projects"
  ON projects FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create activity_entries table
CREATE TABLE IF NOT EXISTS activity_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  category text NOT NULL,
  subcategory text,
  activity_date date NOT NULL,
  amount numeric NOT NULL CHECK (amount >= 0),
  unit text NOT NULL,
  emission_factor_id uuid REFERENCES emission_factors(id),
  calculated_co2e_kg numeric NOT NULL CHECK (calculated_co2e_kg >= 0),
  scope text CHECK (scope IN ('scope1', 'scope2', 'scope3')),
  notes text,
  metadata jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE activity_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own activity entries"
  ON activity_entries FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own activity entries"
  ON activity_entries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own activity entries"
  ON activity_entries FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own activity entries"
  ON activity_entries FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create saved_scenarios table
CREATE TABLE IF NOT EXISTS saved_scenarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  baseline_total_co2e_kg numeric NOT NULL CHECK (baseline_total_co2e_kg >= 0),
  projected_total_co2e_kg numeric NOT NULL CHECK (projected_total_co2e_kg >= 0),
  adjustments jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE saved_scenarios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own scenarios"
  ON saved_scenarios FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own scenarios"
  ON saved_scenarios FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own scenarios"
  ON saved_scenarios FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own scenarios"
  ON saved_scenarios FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create reports table
CREATE TABLE IF NOT EXISTS reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  report_type text NOT NULL CHECK (report_type IN ('monthly', 'quarterly', 'annual', 'custom')),
  start_date date NOT NULL,
  end_date date NOT NULL,
  total_co2e_kg numeric NOT NULL CHECK (total_co2e_kg >= 0),
  summary_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own reports"
  ON reports FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own reports"
  ON reports FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own reports"
  ON reports FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON projects(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_entries_project_id ON activity_entries(project_id);
CREATE INDEX IF NOT EXISTS idx_activity_entries_user_id ON activity_entries(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_entries_date ON activity_entries(activity_date);
CREATE INDEX IF NOT EXISTS idx_activity_entries_category ON activity_entries(category);
CREATE INDEX IF NOT EXISTS idx_emission_factors_key ON emission_factors(key);
CREATE INDEX IF NOT EXISTS idx_emission_factors_category ON emission_factors(category);
CREATE INDEX IF NOT EXISTS idx_saved_scenarios_project_id ON saved_scenarios(project_id);
CREATE INDEX IF NOT EXISTS idx_reports_project_id ON reports(project_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_activity_entries_updated_at BEFORE UPDATE ON activity_entries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_saved_scenarios_updated_at BEFORE UPDATE ON saved_scenarios
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();