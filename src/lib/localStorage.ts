// Local storage service to replace Supabase
export interface User {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string;
  type: 'personal' | 'business';
  created_at: string;
}

export interface ActivityEntry {
  id: string;
  project_id: string;
  category: string;
  subcategory: string | null;
  activity_date: string;
  amount: number;
  unit: string;
  calculated_co2e_kg: number;
  notes: string | null;
  created_at: string;
}

export interface EmissionFactor {
  id: string;
  key: string;
  category: string;
  subcategory: string | null;
  value: number;
  unit: string;
  scope: '1' | '2' | '3';
  source: string;
  is_example: boolean;
  created_at: string;
}

class LocalStorageService {
  private getStorageKey(key: string): string {
    return `ecotrack_${key}`;
  }

  // User management
  async getCurrentUser(): Promise<User | null> {
    const userData = localStorage.getItem(this.getStorageKey('current_user'));
    return userData ? JSON.parse(userData) : null;
  }

  async setCurrentUser(user: User): Promise<void> {
    localStorage.setItem(this.getStorageKey('current_user'), JSON.stringify(user));
  }

  async clearCurrentUser(): Promise<void> {
    localStorage.removeItem(this.getStorageKey('current_user'));
  }

  // Projects
  async getProjects(userId: string): Promise<Project[]> {
    const projects = localStorage.getItem(this.getStorageKey('projects'));
    const allProjects: Project[] = projects ? JSON.parse(projects) : [];
    return allProjects.filter(p => p.user_id === userId);
  }

  async createProject(project: Omit<Project, 'id' | 'created_at'>): Promise<Project> {
    const projects = localStorage.getItem(this.getStorageKey('projects'));
    const allProjects: Project[] = projects ? JSON.parse(projects) : [];
    
    const newProject: Project = {
      ...project,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    
    allProjects.push(newProject);
    localStorage.setItem(this.getStorageKey('projects'), JSON.stringify(allProjects));
    return newProject;
  }

  // Activities
  async getActivities(projectId: string): Promise<ActivityEntry[]> {
    const activities = localStorage.getItem(this.getStorageKey('activities'));
    const allActivities: ActivityEntry[] = activities ? JSON.parse(activities) : [];
    return allActivities.filter(a => a.project_id === projectId);
  }

  async createActivity(activity: Omit<ActivityEntry, 'id' | 'created_at'>): Promise<ActivityEntry> {
    const activities = localStorage.getItem(this.getStorageKey('activities'));
    const allActivities: ActivityEntry[] = activities ? JSON.parse(activities) : [];
    
    const newActivity: ActivityEntry = {
      ...activity,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    
    allActivities.push(newActivity);
    localStorage.setItem(this.getStorageKey('activities'), JSON.stringify(allActivities));
    return newActivity;
  }

  // Emission factors
  async getEmissionFactors(): Promise<EmissionFactor[]> {
    const factors = localStorage.getItem(this.getStorageKey('emission_factors'));
    if (factors) {
      return JSON.parse(factors);
    }
    
    // Initialize with default emission factors
    const defaultFactors: EmissionFactor[] = [
      {
        id: '1',
        key: 'electricity_grid_us',
        category: 'electricity',
        subcategory: 'grid',
        value: 0.429,
        unit: 'kg CO2e/kWh',
        scope: '2',
        source: 'EPA',
        is_example: true,
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        key: 'transportation_car_gasoline',
        category: 'transportation',
        subcategory: 'car',
        value: 0.192,
        unit: 'kg CO2e/km',
        scope: '1',
        source: 'EPA',
        is_example: true,
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        key: 'food_meat_beef',
        category: 'food',
        subcategory: 'meat',
        value: 27.0,
        unit: 'kg CO2e/kg',
        scope: '3',
        source: 'Our World in Data',
        is_example: true,
        created_at: new Date().toISOString(),
      },
    ];
    
    localStorage.setItem(this.getStorageKey('emission_factors'), JSON.stringify(defaultFactors));
    return defaultFactors;
  }

  // Clear all data (for testing)
  async clearAllData(): Promise<void> {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith('ecotrack_')) {
        localStorage.removeItem(key);
      }
    });
  }
}

export const localStorageService = new LocalStorageService();

