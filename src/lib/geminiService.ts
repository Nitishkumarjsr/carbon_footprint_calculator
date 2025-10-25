// Gemini API service for carbon footprint calculations and insights
export interface CarbonCalculationRequest {
  category: string;
  subcategory?: string;
  amount: number;
  unit: string;
  location?: string;
}

export interface CarbonCalculationResponse {
  co2e_kg: number;
  confidence: number;
  explanation: string;
  suggestions: string[];
  equivalent_activities: string[];
}

export interface CarbonInsight {
  category: string;
  insight: string;
  recommendation: string;
  impact_level: 'low' | 'medium' | 'high';
}

class GeminiService {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta';

  constructor() {
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
  }

  private async makeRequest(prompt: string): Promise<any> {
    if (!this.apiKey) {
      throw new Error('Gemini API key not configured');
    }

    const response = await fetch(`${this.baseUrl}/models/gemini-pro:generateContent?key=${this.apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  }

  async calculateCarbonFootprint(request: CarbonCalculationRequest): Promise<CarbonCalculationResponse> {
    const prompt = `
Calculate the carbon footprint for the following activity:

Category: ${request.category}
Subcategory: ${request.subcategory || 'N/A'}
Amount: ${request.amount} ${request.unit}
Location: ${request.location || 'Global average'}

Please provide:
1. CO2e in kg (as a number)
2. Confidence level (0-1)
3. Brief explanation of the calculation
4. 3 suggestions to reduce emissions
5. 2 equivalent activities for context

Respond in JSON format:
{
  "co2e_kg": number,
  "confidence": number,
  "explanation": "string",
  "suggestions": ["string", "string", "string"],
  "equivalent_activities": ["string", "string"]
}
`;

    try {
      const response = await this.makeRequest(prompt);
      const content = response.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (!content) {
        throw new Error('No content received from Gemini');
      }

      // Try to parse JSON from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }

      // Fallback to default calculation if JSON parsing fails
      return this.getFallbackCalculation(request);
    } catch (error) {
      console.error('Gemini API error:', error);
      return this.getFallbackCalculation(request);
    }
  }

  private getFallbackCalculation(request: CarbonCalculationRequest): CarbonCalculationResponse {
    // Fallback emission factors when Gemini API is not available
    const emissionFactors: Record<string, number> = {
      'electricity': 0.429, // kg CO2e/kWh (US average)
      'transportation': 0.192, // kg CO2e/km (gasoline car)
      'food': 2.5, // kg CO2e/kg (average food)
      'waste': 0.1, // kg CO2e/kg (landfill)
    };

    const factor = emissionFactors[request.category] || 0.1;
    const co2e_kg = request.amount * factor;

    return {
      co2e_kg: Math.round(co2e_kg * 100) / 100,
      confidence: 0.7,
      explanation: `Calculated using average emission factor for ${request.category} (${factor} kg CO2e per ${request.unit})`,
      suggestions: [
        'Consider using renewable energy sources',
        'Reduce consumption where possible',
        'Look for more efficient alternatives'
      ],
      equivalent_activities: [
        `Equivalent to driving ${Math.round(co2e_kg / 0.192)} km by car`,
        `Equivalent to ${Math.round(co2e_kg / 0.429)} kWh of electricity`
      ]
    };
  }

  async getCarbonInsights(activities: any[]): Promise<CarbonInsight[]> {
    const prompt = `
Analyze the following carbon footprint activities and provide insights:

${activities.map(a => `${a.category}: ${a.amount} ${a.unit} (${a.calculated_co2e_kg} kg CO2e)`).join('\n')}

Provide 3 insights with:
1. Category being analyzed
2. Insight about the impact
3. Recommendation for improvement
4. Impact level (low/medium/high)

Respond in JSON format:
{
  "insights": [
    {
      "category": "string",
      "insight": "string", 
      "recommendation": "string",
      "impact_level": "low|medium|high"
    }
  ]
}
`;

    try {
      const response = await this.makeRequest(prompt);
      const content = response.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (content) {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const data = JSON.parse(jsonMatch[0]);
          return data.insights || [];
        }
      }
    } catch (error) {
      console.error('Gemini insights error:', error);
    }

    // Fallback insights
    return [
      {
        category: 'Overall',
        insight: 'Your carbon footprint is being tracked effectively',
        recommendation: 'Continue monitoring and look for reduction opportunities',
        impact_level: 'medium' as const
      }
    ];
  }

  async getReductionSuggestions(category: string): Promise<string[]> {
    const suggestions: Record<string, string[]> = {
      'electricity': [
        'Switch to LED light bulbs',
        'Use energy-efficient appliances',
        'Consider solar panels',
        'Turn off lights when not in use'
      ],
      'transportation': [
        'Use public transportation',
        'Carpool or rideshare',
        'Walk or bike for short trips',
        'Consider electric vehicles'
      ],
      'food': [
        'Reduce meat consumption',
        'Buy local and seasonal produce',
        'Minimize food waste',
        'Choose plant-based alternatives'
      ],
      'waste': [
        'Recycle more materials',
        'Compost organic waste',
        'Reduce single-use items',
        'Buy products with less packaging'
      ]
    };

    return suggestions[category] || [
      'Look for energy-efficient alternatives',
      'Reduce consumption where possible',
      'Choose sustainable options'
    ];
  }
}

export const geminiService = new GeminiService();

