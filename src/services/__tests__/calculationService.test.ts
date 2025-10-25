import { calculationService } from '../calculationService';

describe('CalculationService', () => {
  describe('aggregateByCategory', () => {
    it('should aggregate emissions by category', () => {
      const results = [
        {
          co2eKg: 100,
          emissionFactor: {
            id: '1',
            key: 'electricity_grid_us',
            category: 'electricity',
            subcategory: 'grid',
            value: 0.233,
            unit: 'kg_co2e_per_kwh',
            source_url: null,
            region: 'us',
            notes: null,
            is_example: true,
            last_updated: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
        },
        {
          co2eKg: 50,
          emissionFactor: {
            id: '2',
            key: 'transport_car_petrol',
            category: 'transport',
            subcategory: 'car',
            value: 0.18,
            unit: 'kg_co2e_per_km',
            source_url: null,
            region: 'global',
            notes: null,
            is_example: true,
            last_updated: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
        },
      ];

      const aggregated = calculationService.aggregateByCategory(results);

      expect(aggregated).toEqual({
        electricity: 100,
        transport: 50,
      });
    });
  });

  describe('aggregateByScope', () => {
    it('should aggregate emissions by scope', () => {
      const results = [
        {
          co2eKg: 100,
          emissionFactor: {
            id: '1',
            key: 'electricity_grid_us',
            category: 'electricity',
            subcategory: 'grid',
            value: 0.233,
            unit: 'kg_co2e_per_kwh',
            source_url: null,
            region: 'us',
            notes: null,
            is_example: true,
            last_updated: new Date().toISOString(),
            created_at: new Date().toISOString(),
          },
          breakdown: {
            scope2: 100,
          },
        },
      ];

      const aggregated = calculationService.aggregateByScope(results);

      expect(aggregated).toEqual({
        scope2: 100,
      });
    });
  });
});
