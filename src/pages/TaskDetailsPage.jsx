import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Flag, Clock, CheckCircle } from 'lucide-react';
import { getTasks, updateTask, formatDateTime, formatDate, daysUntilDeadline } from '../utils/taskUtils';
import TaskStatus from '../components/TaskStatus';
import '../styles/TaskDetailsPage.css';

const TaskDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(() => {
    const tasks = getTasks();
    return tasks.find(t => t.id === id) || null;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const handleStatusChange = (newStatus) => {
    const updated = updateTask(task.id, { status: newStatus });
    setTask(updated);
    setEditedTask(updated);
  };

  const handleSaveEdit = () => {
    const updated = updateTask(task.id, editedTask);
    setTask(updated);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTask(task);
    setIsEditing(false);
  };

  if (!task) {
    return (
      <div className="task-details-page not-found">
        <div className="not-found-content">
          <p>📭 Task not found</p>
          <Link to="/dashboard" className="back-link">
            Go back to dashboard
          </Link>
        </div>
      </div>
    );
  }

  const days = daysUntilDeadline(task.dueDate);
  const isOverdue = days < 0;
  const isSoon = days <= 3 && days > 0;

  return (
    <div className="task-details-page">
      <button className="back-btn" onClick={() => navigate('/dashboard')}>
        <ArrowLeft size={20} />
        Back to Dashboard
      </button>

      <div className="task-details-container">
        <div className="task-details-card">
          <div className="details-header">
            {isEditing ? (
              <input
                type="text"
                className="edit-title-input"
                onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                value={editedTask.title}
              />
            ) : (
              <h1 className="task-title">{task.title}</h1>
            )}
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          </div>

          <div className="task-status-section">
            <p className="section-label">Task Status</p>
            <TaskStatus status={task.status} onChange={handleStatusChange} />
          </div>

          <div className="task-description-section">
            <p className="section-label">Description</p>
            {isEditing ? (
              <textarea
                value={editedTask.description}
                onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                className="edit-description-input"
                rows="5"
              />
            ) : (
              <p className="task-description">{task.description}</p>
            )}
          </div>

          <div className="task-meta-section">
            <p className="section-label">Task Information</p>
            <div className="meta-grid">
              <div className="meta-item">
                <Calendar size={20} />
                <div>
                  <span className="meta-label">Due Date</span>
                  <p className={isOverdue ? 'overdue' : isSoon ? 'soon' : ''}>
                    {formatDate(task.dueDate)}
                    {isOverdue && <span className="overdue-badge"> (Overdue)</span>}
                    {isSoon && <span className="soon-badge"> ({days} day{days === 1 ? '' : 's'} left)</span>}
                  </p>
                </div>
              </div>

              <div className="meta-item">
                <User size={20} />
                <div>
                  <span className="meta-label">Assigned To</span>
                  <p>{task.assignedTeamMember}</p>
                </div>
              </div>

              <div className="meta-item">
                <Clock size={20} />
                <div>
                  <span className="meta-label">Created At</span>
                  <p>{formatDateTime(task.createdAt)}</p>
                </div>
              </div>

              <div className="meta-item">
                <User size={20} />
                <div>
                  <span className="meta-label">Created By</span>
                  <p>{task.createdByName}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="task-actions">
            {isEditing ? (
              <>
                <button className="save-btn" onClick={handleSaveEdit}>
                  Save Changes
                </button>
                <button className="cancel-btn" onClick={handleCancel}>
                  Cancel
                </button>
              </>
            ) : (
              <button className="edit-btn" onClick={() => setIsEditing(true)}>
                Edit Task
              </button>
            )}
          </div>

          {task.status === 'completed' && (
            <div className="completion-badge">
              <CheckCircle size={32} />
              <p>Task Completed!</p>
              <span>Great job! Keep up the excellent work.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsPage;


