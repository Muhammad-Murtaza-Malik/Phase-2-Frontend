import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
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

interface TaskListProps {
  filter?: string;
}

const TaskList: React.FC<TaskListProps> = ({ filter = 'all' }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const tasksData = await api.getTasks();
      setTasks(tasksData);
      setError(null);
    } catch (err) {
      setError('Failed to load tasks');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = (newTask: Task) => {
    setTasks([newTask, ...tasks]);
  };

  const handleTaskUpdated = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const handleTaskDeleted = (taskId: string) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  // Filter tasks based on the selected filter
  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'completed':
        return task.completed;
      case 'today':
        // Compare task creation date with today's date
        const today = new Date();
        const taskDate = new Date(task.created_at);
        return taskDate.getDate() === today.getDate() &&
               taskDate.getMonth() === today.getMonth() &&
               taskDate.getFullYear() === today.getFullYear();
      case 'important':
        // For now, considering tasks with descriptions as important
        // In a real app, you might have an 'important' field in the task
        return !!task.description;
      case 'upcoming':
        // For now, showing incomplete tasks
        return !task.completed;
      default:
        return true; // 'all' filter
    }
  });

  if (loading) return (
    <div className="text-center py-16">
      <div className="inline-block animate-bounce">
        <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center">
          <span className="text-2xl text-white">📝</span>
        </div>
      </div>
      <p className="mt-4 text-lg font-medium text-gray-700">Loading your tasks...</p>
    </div>
  );

  if (error) return (
    <div className="error-message max-w-2xl mx-auto">
      <div className="flex">
        <div className="flex-shrink-0">
          <span>⚠️</span>
        </div>
        <div className="ml-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="task-list-header">
        <h1 className="task-list-title">
          {filter === 'completed' ? 'Completed Tasks' :
           filter === 'today' ? 'Today\'s Tasks' :
           filter === 'important' ? 'Important Tasks' :
           filter === 'upcoming' ? 'Upcoming Tasks' : 'My Tasks'}
        </h1>
        <p className="task-list-subtitle">Organize your day, one task at a time ✨</p>
      </div>

      <TaskForm onTaskCreated={handleTaskCreated} />

      <div className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            {filter === 'completed' ? 'Completed Tasks' :
             filter === 'today' ? 'Today\'s Tasks' :
             filter === 'important' ? 'Important Tasks' :
             filter === 'upcoming' ? 'Upcoming Tasks' : 'Your Tasks'}
          </h2>
          <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
            {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3 className="empty-title">No {filter} tasks</h3>
            <p className="empty-description">
              {filter === 'completed'
                ? 'Complete some tasks to see them here.'
                : filter === 'today'
                  ? 'Add tasks for today to get started.'
                  : filter === 'important'
                    ? 'Mark tasks as important or add descriptions.'
                    : filter === 'upcoming'
                      ? 'Add upcoming tasks to get started.'
                      : 'Get started by adding your first task above. You\'ve got this! 💪'}
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {filteredTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onTaskUpdated={handleTaskUpdated}
                onTaskDeleted={handleTaskDeleted}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TaskList;