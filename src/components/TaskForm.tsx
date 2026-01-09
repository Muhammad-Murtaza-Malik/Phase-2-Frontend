import React, { useState } from 'react';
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

interface TaskFormProps {
  onTaskCreated: (newTask: Task) => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    try {
      const newTask = await api.createTask({
        title: title.trim(),
        description: description.trim() || undefined
      });

      onTaskCreated(newTask);
      setTitle('');
      setDescription('');
      setError(null);
    } catch (err) {
      setError('Failed to create task');
      console.error('Error creating task:', err);
    }
  };

  return (
    <div className="task-form-container">
      <div className="task-form-header">
        <div className="task-form-icon-container">
          <span className="task-form-icon">➕</span>
        </div>
        <h2 className="task-form-title">Add New Task</h2>
      </div>

      {error && (
        <div className="error-message mb-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <span>⚠️</span>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="task-form">
        <div className="form-input-group">
          <label htmlFor="title" className="form-input-label">
            <span className="label-icon">🎯</span> Task Title *
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="form-input"
            placeholder="What needs to be done?"
          />
        </div>

        <div className="form-input-group">
          <label htmlFor="description" className="form-input-label">
            <span className="label-icon">📝</span> Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-textarea"
            placeholder="Add more details about this task..."
            rows={3}
          />
        </div>

        <button
          type="submit"
          className="form-submit-button"
        >
          <span className="button-icon">✨</span> Add Task
        </button>
      </form>
    </div>
  );
};

export default TaskForm;