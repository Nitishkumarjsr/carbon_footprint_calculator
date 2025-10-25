/*
  # Seed Example Emission Factors (v2)
  
  ## Important Notice
  **ALL VALUES ARE EXAMPLES ONLY** - These are placeholder values for demonstration purposes.
  Before production use, replace with authoritative emission factors from:
  - EPA (Environmental Protection Agency): https://www.epa.gov/climateleadership/ghg-emission-factors-hub
  - IEA (International Energy Agency): https://www.iea.org/
  - UK Government GHG Conversion Factors: https://www.gov.uk/government/collections/government-conversion-factors-for-company-reporting
  - GHG Protocol: https://ghgprotocol.org/
  
  ## Emission Factors Included
  - Electricity (grid average by region)
  - Fuels (petrol, diesel, natural gas)
  - Transportation (car, bus, train, flights)
  - Food (beef, chicken, vegetables, etc.)
  - Waste
  - Business operations
*/

-- Electricity emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('electricity_grid_us', 'electricity', 'grid', 0.233, 'kg_co2e_per_kwh', 'us', 'US grid average - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('electricity_grid_uk', 'electricity', 'grid', 0.193, 'kg_co2e_per_kwh', 'uk', 'UK grid average - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('electricity_grid_global', 'electricity', 'grid', 0.475, 'kg_co2e_per_kwh', 'global', 'Global grid average - EXAMPLE VALUE', true, 'https://www.iea.org/'),
('electricity_solar', 'electricity', 'renewable', 0.041, 'kg_co2e_per_kwh', 'global', 'Solar PV lifecycle - EXAMPLE VALUE', true, 'https://www.ipcc.ch/'),
('electricity_wind', 'electricity', 'renewable', 0.011, 'kg_co2e_per_kwh', 'global', 'Wind power lifecycle - EXAMPLE VALUE', true, 'https://www.ipcc.ch/')
ON CONFLICT (key) DO NOTHING;

-- Fuel emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('fuel_petrol', 'fuel', 'petrol', 2.31, 'kg_co2e_per_liter', 'global', 'Petrol/Gasoline - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('fuel_diesel', 'fuel', 'diesel', 2.68, 'kg_co2e_per_liter', 'global', 'Diesel - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('fuel_natural_gas', 'fuel', 'natural_gas', 0.202, 'kg_co2e_per_kwh', 'global', 'Natural gas - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('fuel_lpg', 'fuel', 'lpg', 1.51, 'kg_co2e_per_liter', 'global', 'Liquid Petroleum Gas - EXAMPLE VALUE', true, 'https://www.epa.gov/')
ON CONFLICT (key) DO NOTHING;

-- Transportation emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('transport_car_petrol', 'transport', 'car', 0.180, 'kg_co2e_per_km', 'global', 'Average petrol car - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_car_diesel', 'transport', 'car', 0.171, 'kg_co2e_per_km', 'global', 'Average diesel car - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_car_electric', 'transport', 'car', 0.053, 'kg_co2e_per_km', 'global', 'Electric car (global grid) - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_car_hybrid', 'transport', 'car', 0.109, 'kg_co2e_per_km', 'global', 'Hybrid car - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_motorcycle', 'transport', 'motorcycle', 0.113, 'kg_co2e_per_km', 'global', 'Average motorcycle - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_bus', 'transport', 'bus', 0.089, 'kg_co2e_per_km', 'global', 'Average bus per passenger - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_train', 'transport', 'train', 0.041, 'kg_co2e_per_km', 'global', 'Average train per passenger - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('transport_subway', 'transport', 'subway', 0.028, 'kg_co2e_per_km', 'global', 'Average subway/metro per passenger - EXAMPLE VALUE', true, 'https://www.gov.uk/')
ON CONFLICT (key) DO NOTHING;

-- Flight emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('flight_short_haul', 'transport', 'flight', 0.255, 'kg_co2e_per_km', 'global', 'Short-haul flight (<500 km) with radiative forcing - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('flight_medium_haul', 'transport', 'flight', 0.156, 'kg_co2e_per_km', 'global', 'Medium-haul flight (500-3700 km) with radiative forcing - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('flight_long_haul', 'transport', 'flight', 0.150, 'kg_co2e_per_km', 'global', 'Long-haul flight (>3700 km) with radiative forcing - EXAMPLE VALUE', true, 'https://www.gov.uk/')
ON CONFLICT (key) DO NOTHING;

-- Food emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('food_beef', 'food', 'meat', 27.0, 'kg_co2e_per_kg', 'global', 'Beef - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_lamb', 'food', 'meat', 39.2, 'kg_co2e_per_kg', 'global', 'Lamb & Mutton - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_pork', 'food', 'meat', 12.1, 'kg_co2e_per_kg', 'global', 'Pork - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_chicken', 'food', 'meat', 6.9, 'kg_co2e_per_kg', 'global', 'Chicken/Poultry - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_fish_farmed', 'food', 'seafood', 5.1, 'kg_co2e_per_kg', 'global', 'Farmed fish - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_cheese', 'food', 'dairy', 13.5, 'kg_co2e_per_kg', 'global', 'Cheese - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_milk', 'food', 'dairy', 1.9, 'kg_co2e_per_liter', 'global', 'Cow milk - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_eggs', 'food', 'eggs', 4.5, 'kg_co2e_per_kg', 'global', 'Eggs - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_rice', 'food', 'grains', 2.7, 'kg_co2e_per_kg', 'global', 'Rice - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_vegetables', 'food', 'vegetables', 0.4, 'kg_co2e_per_kg', 'global', 'Average vegetables - EXAMPLE VALUE', true, 'https://ourworldindata.org/'),
('food_fruits', 'food', 'fruits', 0.5, 'kg_co2e_per_kg', 'global', 'Average fruits - EXAMPLE VALUE', true, 'https://ourworldindata.org/')
ON CONFLICT (key) DO NOTHING;

-- Waste emission factors (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('waste_landfill', 'waste', 'landfill', 0.57, 'kg_co2e_per_kg', 'global', 'Waste to landfill - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('waste_recycling', 'waste', 'recycling', -0.04, 'kg_co2e_per_kg', 'global', 'Recycling (avoided emissions) - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('waste_composting', 'waste', 'composting', 0.06, 'kg_co2e_per_kg', 'global', 'Composting - EXAMPLE VALUE', true, 'https://www.epa.gov/'),
('waste_incineration', 'waste', 'incineration', 0.41, 'kg_co2e_per_kg', 'global', 'Waste incineration - EXAMPLE VALUE', true, 'https://www.epa.gov/')
ON CONFLICT (key) DO NOTHING;

-- Business operations (EXAMPLE VALUES)
INSERT INTO emission_factors (key, category, subcategory, value, unit, region, notes, is_example, source_url) VALUES
('office_paper', 'office', 'supplies', 0.92, 'kg_co2e_per_kg', 'global', 'Paper production - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('office_water', 'office', 'utilities', 0.34, 'kg_co2e_per_m3', 'global', 'Water supply and treatment - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('shipping_ground', 'shipping', 'ground', 0.098, 'kg_co2e_per_kg_km', 'global', 'Ground freight per kg per km - EXAMPLE VALUE', true, 'https://www.gov.uk/'),
('shipping_air', 'shipping', 'air', 0.602, 'kg_co2e_per_kg_km', 'global', 'Air freight per kg per km - EXAMPLE VALUE', true, 'https://www.gov.uk/')
ON CONFLICT (key) DO NOTHING;