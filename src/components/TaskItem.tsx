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

interface TaskItemProps {
  task: Task;
  onTaskUpdated: (updatedTask: Task) => void;
  onTaskDeleted: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [completed, setCompleted] = useState(task.completed);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const updatedTask = await api.updateTask(task.id, {
        title,
        description,
        completed
      });
      onTaskUpdated(updatedTask);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDelete = async () => {
    try {
      await api.deleteTask(task.id);
      onTaskDeleted(task.id);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleToggleComplete = async () => {
    try {
      const updatedTask = await api.updateTask(task.id, {
        completed: !completed
      });
      setCompleted(!completed);
      onTaskUpdated(updatedTask);
    } catch (error) {
      console.error('Error updating task completion:', error);
    }
  };

  return (
    <li className={`task-item ${completed ? 'completed' : 'pending'}`}>
      {isEditing ? (
        <form onSubmit={handleUpdate} className="task-edit-form">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="edit-input"
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="edit-textarea"
            placeholder="Description (optional)"
          />
          <div className="edit-buttons">
            <button
              type="submit"
              className="edit-button-primary"
            >
              <span className="mr-1">💾</span> Save
            </button>
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
                setTitle(task.title);
                setDescription(task.description || '');
                setCompleted(task.completed);
              }}
              className="edit-button-secondary"
            >
              <span className="mr-1">↩️</span> Cancel
            </button>
          </div>
        </form>
      ) : (
        <div>
          <div className="task-item-content">
            <div className="task-checkbox-container">
              <input
                type="checkbox"
                checked={completed}
                onChange={handleToggleComplete}
                className="task-checkbox"
              />
            </div>
            <div className="task-details">
              <h3 className={`task-title ${completed ? 'completed' : ''}`}>
                {title}
              </h3>
              {description && (
                <p className={`task-description ${completed ? 'completed' : ''}`}>
                  {description}
                </p>
              )}
              <div className="task-created-date">
                <span className="date-icon">📅</span>
                <span>Created: {new Date(task.created_at).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="task-actions">
              <button
                onClick={() => setIsEditing(true)}
                className="action-button edit-button"
                title="Edit task"
              >
                ✏️
              </button>
              <button
                onClick={handleDelete}
                className="action-button delete-button"
                title="Delete task"
              >
                🗑️
              </button>
            </div>
          </div>
          {!completed && (
            <div className="progress-bar">
              <div className="progress-line"></div>
              <span className="progress-label">Pending</span>
              <div className="progress-line"></div>
            </div>
          )}
        </div>
      )}
    </li>
  );
};

export default TaskItem;