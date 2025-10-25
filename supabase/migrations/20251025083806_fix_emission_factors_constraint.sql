/*
  # Fix Emission Factors Constraint
  
  Allow negative values for emission factors to support avoided emissions
  (e.g., recycling, renewable energy offsets)
*/

ALTER TABLE emission_factors DROP CONSTRAINT IF EXISTS emission_factors_value_check;

-- Allow negative values for avoided emissions
ALTER TABLE emission_factors ADD CONSTRAINT emission_factors_value_check CHECK (value >= -1000);