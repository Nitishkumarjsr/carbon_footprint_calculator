export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          name: string
          avatar_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          name: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          avatar_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      emission_factors: {
        Row: {
          id: string
          key: string
          category: string
          subcategory: string | null
          value: number
          unit: string
          source_url: string | null
          region: string
          notes: string | null
          is_example: boolean
          last_updated: string
          created_at: string
        }
        Insert: {
          id?: string
          key: string
          category: string
          subcategory?: string | null
          value: number
          unit: string
          source_url?: string | null
          region?: string
          notes?: string | null
          is_example?: boolean
          last_updated?: string
          created_at?: string
        }
        Update: {
          id?: string
          key?: string
          category?: string
          subcategory?: string | null
          value?: number
          unit?: string
          source_url?: string | null
          region?: string
          notes?: string | null
          is_example?: boolean
          last_updated?: string
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          user_id: string
          title: string
          description: string | null
          type: 'personal' | 'business'
          start_date: string | null
          end_date: string | null
          is_archived: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          description?: string | null
          type: 'personal' | 'business'
          start_date?: string | null
          end_date?: string | null
          is_archived?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          description?: string | null
          type?: 'personal' | 'business'
          start_date?: string | null
          end_date?: string | null
          is_archived?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      activity_entries: {
        Row: {
          id: string
          project_id: string
          user_id: string
          category: string
          subcategory: string | null
          activity_date: string
          amount: number
          unit: string
          emission_factor_id: string | null
          calculated_co2e_kg: number
          scope: 'scope1' | 'scope2' | 'scope3' | null
          notes: string | null
          metadata: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          user_id: string
          category: string
          subcategory?: string | null
          activity_date: string
          amount: number
          unit: string
          emission_factor_id?: string | null
          calculated_co2e_kg: number
          scope?: 'scope1' | 'scope2' | 'scope3' | null
          notes?: string | null
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          user_id?: string
          category?: string
          subcategory?: string | null
          activity_date?: string
          amount?: number
          unit?: string
          emission_factor_id?: string | null
          calculated_co2e_kg?: number
          scope?: 'scope1' | 'scope2' | 'scope3' | null
          notes?: string | null
          metadata?: Json | null
          created_at?: string
          updated_at?: string
        }
      }
      saved_scenarios: {
        Row: {
          id: string
          project_id: string
          user_id: string
          name: string
          description: string | null
          baseline_total_co2e_kg: number
          projected_total_co2e_kg: number
          adjustments: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          project_id: string
          user_id: string
          name: string
          description?: string | null
          baseline_total_co2e_kg: number
          projected_total_co2e_kg: number
          adjustments?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          user_id?: string
          name?: string
          description?: string | null
          baseline_total_co2e_kg?: number
          projected_total_co2e_kg?: number
          adjustments?: Json
          created_at?: string
          updated_at?: string
        }
      }
      reports: {
        Row: {
          id: string
          project_id: string
          user_id: string
          name: string
          report_type: 'monthly' | 'quarterly' | 'annual' | 'custom'
          start_date: string
          end_date: string
          total_co2e_kg: number
          summary_data: Json
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          user_id: string
          name: string
          report_type: 'monthly' | 'quarterly' | 'annual' | 'custom'
          start_date: string
          end_date: string
          total_co2e_kg: number
          summary_data?: Json
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          user_id?: string
          name?: string
          report_type?: 'monthly' | 'quarterly' | 'annual' | 'custom'
          start_date?: string
          end_date?: string
          total_co2e_kg?: number
          summary_data?: Json
          created_at?: string
        }
      }
    }
  }
}
