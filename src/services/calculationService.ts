import { supabase } from '../lib/supabase';
import type { Database } from '../lib/database.types';

type EmissionFactor = Database['public']['Tables']['emission_factors']['Row'];

export interface ActivityInput {
  category: string;
  subcategory?: string;
  amount: number;
  unit: string;
  activityDate: string;
  notes?: string;
  region?: string;
}

export interface CalculationResult {
  co2eKg: number;
  emissionFactor: EmissionFactor;
  breakdown?: {
    scope1?: number;
    scope2?: number;
    scope3?: number;
  };
}

class CalculationService {
  private factorsCache: Map<string, EmissionFactor> = new Map();
  private cacheTimestamp: number = 0;
  private readonly CACHE_DURATION = 5 * 60 * 1000;

  async getEmissionFactors(forceRefresh = false): Promise<EmissionFactor[]> {
    const now = Date.now();

    if (!forceRefresh && now - this.cacheTimestamp < this.CACHE_DURATION && this.factorsCache.size > 0) {
      return Array.from(this.factorsCache.values());
    }

    const { data, error } = await supabase
      .from('emission_factors')
      .select('*')
      .order('category', { ascending: true });

    if (error) throw error;

    this.factorsCache.clear();
    data?.forEach(factor => {
      this.factorsCache.set(factor.key, factor);
    });
    this.cacheTimestamp = now;

    return data || [];
  }

  async getFactorByKey(key: string): Promise<EmissionFactor | null> {
    await this.getEmissionFactors();
    return this.factorsCache.get(key) || null;
  }

  async getFactorsByCategory(category: string, region?: string): Promise<EmissionFactor[]> {
    const factors = await this.getEmissionFactors();
    return factors.filter(f => {
      const categoryMatch = f.category === category;
      const regionMatch = !region || f.region === region || f.region === 'global';
      return categoryMatch && regionMatch;
    });
  }

  async calculateEmission(input: ActivityInput): Promise<CalculationResult> {
    const { category, subcategory, amount, unit, region = 'global' } = input;

    let factor: EmissionFactor | null = null;

    if (subcategory) {
      const key = `${category}_${subcategory}`.toLowerCase().replace(/\s+/g, '_');
      factor = await this.getFactorByKey(key);
    }

    if (!factor) {
      const factors = await this.getFactorsByCategory(category, region);
      factor = factors.find(f => f.subcategory === subcategory || !subcategory) || factors[0];
    }

    if (!factor) {
      throw new Error(`No emission factor found for category: ${category}, subcategory: ${subcategory}`);
    }

    if (factor.unit !== unit && !this.areUnitsCompatible(factor.unit, unit)) {
      throw new Error(`Unit mismatch: expected ${factor.unit}, got ${unit}`);
    }

    const convertedAmount = this.convertUnit(amount, unit, factor.unit);
    const co2eKg = convertedAmount * factor.value;

    const scope = this.determineScope(category, subcategory);

    return {
      co2eKg: Math.round(co2eKg * 100) / 100,
      emissionFactor: factor,
      breakdown: scope ? { [scope]: co2eKg } : undefined,
    };
  }

  async calculateBatch(inputs: ActivityInput[]): Promise<CalculationResult[]> {
    return Promise.all(inputs.map(input => this.calculateEmission(input)));
  }

  private areUnitsCompatible(factorUnit: string, inputUnit: string): boolean {
    const unitMap: Record<string, string[]> = {
      'kg_co2e_per_kwh': ['kwh', 'kilowatt_hour'],
      'kg_co2e_per_liter': ['liter', 'litre', 'l'],
      'kg_co2e_per_km': ['km', 'kilometer'],
      'kg_co2e_per_kg': ['kg', 'kilogram'],
      'kg_co2e_per_m3': ['m3', 'cubic_meter'],
      'kg_co2e_per_kg_km': ['kg_km'],
    };

    const normalizedFactorUnit = factorUnit.toLowerCase();
    const normalizedInputUnit = inputUnit.toLowerCase();

    return Object.entries(unitMap).some(([standard, variants]) => {
      return (
        (normalizedFactorUnit.includes(standard) || variants.some(v => normalizedFactorUnit.includes(v))) &&
        variants.some(v => normalizedInputUnit.includes(v))
      );
    });
  }

  private convertUnit(amount: number, fromUnit: string, toUnit: string): number {
    if (fromUnit === toUnit) return amount;

    const conversionFactors: Record<string, Record<string, number>> = {
      'liter': { 'gallon': 0.264172 },
      'gallon': { 'liter': 3.78541 },
      'km': { 'mile': 0.621371 },
      'mile': { 'km': 1.60934 },
      'kg': { 'lb': 2.20462 },
      'lb': { 'kg': 0.453592 },
    };

    const from = fromUnit.toLowerCase();
    const to = toUnit.toLowerCase();

    if (conversionFactors[from] && conversionFactors[from][to]) {
      return amount * conversionFactors[from][to];
    }

    return amount;
  }

  private determineScope(category: string, subcategory?: string): 'scope1' | 'scope2' | 'scope3' | null {
    const scope1Categories = ['fuel'];
    const scope2Categories = ['electricity'];
    const scope3Categories = ['transport', 'food', 'waste', 'shipping', 'office'];

    if (scope1Categories.includes(category)) return 'scope1';
    if (scope2Categories.includes(category)) return 'scope2';
    if (scope3Categories.includes(category)) return 'scope3';

    return null;
  }

  aggregateByCategory(results: CalculationResult[]): Record<string, number> {
    return results.reduce((acc, result) => {
      const category = result.emissionFactor.category;
      acc[category] = (acc[category] || 0) + result.co2eKg;
      return acc;
    }, {} as Record<string, number>);
  }

  aggregateByScope(results: CalculationResult[]): Record<string, number> {
    return results.reduce((acc, result) => {
      if (result.breakdown) {
        Object.entries(result.breakdown).forEach(([scope, value]) => {
          acc[scope] = (acc[scope] || 0) + value;
        });
      }
      return acc;
    }, {} as Record<string, number>);
  }
}

export const calculationService = new CalculationService();
