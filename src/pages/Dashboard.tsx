import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { localStorageService, Project, ActivityEntry } from '../lib/localStorage';
import { Button } from '../components/ui/Button';
import { KPICard } from '../components/dashboard/KPICard';
import { EmissionsLineChart } from '../components/charts/EmissionsLineChart';
import { CategoryPieChart } from '../components/charts/CategoryPieChart';
import { Activity, TrendingDown, Calendar, Plus, LogOut, Leaf, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { format, subMonths } from 'date-fns';
import { AddActivityModal } from '../components/modals/AddActivityModal';
import { exportService } from '../services/exportService';

// Using types from localStorage service

export function Dashboard() {
  const { user, signOut } = useAuth();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activities, setActivities] = useState<ActivityEntry[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadProjects();
    }
  }, [user]);

  useEffect(() => {
    if (selectedProject) {
      loadActivities();
    }
  }, [selectedProject]);

  const loadProjects = async () => {
    try {
      const projects = await localStorageService.getProjects(user!.id);

      if (projects.length > 0) {
        setSelectedProject(projects[0]);
      } else {
        const newProject = await localStorageService.createProject({
          user_id: user!.id,
          title: 'My Carbon Footprint',
          description: 'Personal carbon tracking',
          type: 'personal',
        });
        setSelectedProject(newProject);
      }
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadActivities = async () => {
    try {
      const data = await localStorageService.getActivities(selectedProject!.id);
      setActivities(data);
    } catch (error) {
      console.error('Error loading activities:', error);
    }
  };

  const totalEmissions = activities.reduce((sum, a) => sum + a.calculated_co2e_kg, 0);
  const monthlyAverage = activities.length > 0 ? totalEmissions / Math.max(1, new Set(activities.map(a => a.activity_date.substring(0, 7))).size) : 0;

  const categoryBreakdown = activities.reduce((acc, a) => {
    acc[a.category] = (acc[a.category] || 0) + a.calculated_co2e_kg;
    return acc;
  }, {} as Record<string, number>);

  const topCategory = Object.entries(categoryBreakdown).sort(([, a], [, b]) => b - a)[0];

  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const date = subMonths(new Date(), 5 - i);
    const monthStr = format(date, 'yyyy-MM');
    const monthActivities = activities.filter(a => a.activity_date.startsWith(monthStr));
    const monthTotal = monthActivities.reduce((sum, a) => sum + a.calculated_co2e_kg, 0);
    return {
      date: format(date, 'MMM yyyy'),
      emissions: Math.round(monthTotal * 100) / 100,
    };
  });

  const pieData = Object.entries(categoryBreakdown).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    value: Math.round(value * 100) / 100,
  }));

  const handleExport = (format: 'csv' | 'pdf') => {
    if (!selectedProject || activities.length === 0) return;

    const exportData = {
      projectTitle: selectedProject.title,
      periodStart: activities[activities.length - 1].activity_date,
      periodEnd: activities[0].activity_date,
      totalEmissions,
      activities: activities.map(a => ({
        date: a.activity_date,
        category: a.category,
        subcategory: a.subcategory || undefined,
        amount: a.amount,
        unit: a.unit,
        emissions: a.calculated_co2e_kg,
        notes: a.notes || undefined,
      })),
      categoryBreakdown,
    };

    if (format === 'csv') {
      exportService.exportToCSV(exportData);
    } else {
      exportService.exportToPDF(exportData);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="inline-block"
          >
            <Leaf size={48} className="text-emerald-600" />
          </motion.div>
          <p className="mt-4 text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <nav className="bg-white/70 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Leaf size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">EcoTrack</h1>
                <p className="text-sm text-slate-600">{selectedProject?.title}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              {activities.length > 0 && (
                <>
                  <Button variant="ghost" size="sm" onClick={() => handleExport('csv')}>
                    <Download size={16} className="mr-2" />
                    CSV
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleExport('pdf')}>
                    <Download size={16} className="mr-2" />
                    PDF
                  </Button>
                </>
              )}
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut size={16} className="mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
              <p className="text-slate-600 mt-1">Track and analyze your carbon footprint</p>
            </div>
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus size={20} className="mr-2" />
              Add Activity
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <KPICard
              title="Total CO₂e"
              value={`${totalEmissions.toFixed(2)} kg`}
              subtitle="All time emissions"
              icon={Activity}
              color="emerald"
            />
            <KPICard
              title="Monthly Average"
              value={`${monthlyAverage.toFixed(2)} kg`}
              subtitle="Average per month"
              icon={Calendar}
              color="teal"
            />
            <KPICard
              title="Top Category"
              value={topCategory ? topCategory[0].charAt(0).toUpperCase() + topCategory[0].slice(1) : 'N/A'}
              subtitle={topCategory ? `${topCategory[1].toFixed(2)} kg CO₂e` : 'No data yet'}
              icon={TrendingDown}
              color="cyan"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <EmissionsLineChart data={last6Months} />
            {pieData.length > 0 && <CategoryPieChart data={pieData} />}
          </div>

          {activities.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/70 backdrop-blur-md rounded-xl p-12 text-center border border-slate-200"
            >
              <Activity size={48} className="mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No Activities Yet</h3>
              <p className="text-slate-600 mb-6">Start tracking your carbon footprint by adding your first activity</p>
              <Button onClick={() => setIsAddModalOpen(true)}>
                <Plus size={20} className="mr-2" />
                Add Your First Activity
              </Button>
            </motion.div>
          )}
        </div>
      </main>

      {selectedProject && (
        <AddActivityModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          projectId={selectedProject.id}
          onActivityAdded={loadActivities}
        />
      )}
    </div>
  );
}
