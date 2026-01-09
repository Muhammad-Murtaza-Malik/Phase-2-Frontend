import React, { useState, useEffect } from 'react';
import TaskList from '../components/TaskList';
import ProtectedRoute from '../components/ProtectedRoute';
import Layout from '../components/Layout';
import api from '@/services/api';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  user_id: string;
  created_at: string;
  updated_at: string;
}

const DashboardPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks and calculate stats
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const tasksData = await api.getTasks();
        setTasks(tasksData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching tasks:', error);
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Calculate stats based on current tasks
  const stats = {
    total: tasks.length,
    completed: tasks.filter(task => task.completed).length,
    pending: tasks.filter(task => !task.completed).length
  };

  const filters = [
    { id: 'all', label: 'All Tasks' },
    { id: 'today', label: 'Today' },
    { id: 'completed', label: 'Completed' },
    { id: 'important', label: 'Important' },
    { id: 'upcoming', label: 'Upcoming' },
  ];

  if (loading) {
    return (
      <ProtectedRoute>
        <Layout title="Dashboard">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        </Layout>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <Layout title="Dashboard">
        <div className="dashboard-container max-w-6xl mx-auto p-4">
          {/* Stats Section */}
          <div className="stats-grid grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="stat-card bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm text-gray-500">Total Tasks</h3>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="stat-card bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm text-gray-500">Completed</h3>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </div>
            <div className="stat-card bg-white p-4 rounded-lg shadow-sm border border-gray-200">
              <h3 className="text-sm text-gray-500">Pending</h3>
              <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
            </div>
          </div>

          {/* Filters Section */}
          <div className="filters-section mb-8">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeFilter === filter.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Task List */}
          <TaskList filter={activeFilter} />
        </div>
      </Layout>
    </ProtectedRoute>
  );
};

export default DashboardPage;