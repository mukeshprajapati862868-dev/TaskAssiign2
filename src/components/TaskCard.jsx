import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, AlertCircle, Calendar, User } from 'lucide-react';
import { formatDate, daysUntilDeadline, getUserName } from '../utils/taskUtils';
import '../styles/TaskCard.css';

const TaskCard = ({ task }) => {
  const statusIcons = {
    pending: <AlertCircle size={18} className="status-icon pending" />,
    inProgress: <Clock size={18} className="status-icon inprogress" />,
    completed: <CheckCircle size={18} className="status-icon completed" />,
  };

  const statusLabels = {
    pending: 'Pending',
    inProgress: 'In Progress',
    completed: 'Completed',
  };

  const days = daysUntilDeadline(task.dueDate);
  const isOverdue = days < 0;
  const isSoon = days <= 3 && days > 0;

  return (
    <Link to={`/task/${task.id}`} className="task-card-link">
      <div className="task-card">
        <div className="task-header">
          <div className="task-title-section">
            <h3 className="task-title">{task.title}</h3>
            <div className="status-badge">
              {statusIcons[task.status]}
              <span>{statusLabels[task.status]}</span>
            </div>
          </div>
          {task.priority && (
            <span className={`priority-badge priority-${task.priority}`}>
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          )}
        </div>

        <p className="task-description">{task.description.substring(0, 100)}...</p>

        <div className="task-meta">
          <div className="meta-item">
            <Calendar size={16} />
            <span className={isOverdue ? 'overdue' : isSoon ? 'soon' : ''}>
              {formatDate(task.dueDate)}
            </span>
          </div>
          {task.assignedTo && (
            <div className="meta-item">
              <User size={16} />
              <span>{task.assignedTeamMember || getUserName(task.assignedTo) || task.assignedTo || ''}</span>
            </div>
          )}
        </div>

        {(isOverdue || isSoon) && (
          <div className={`deadline-alert ${isOverdue ? 'overdue' : 'soon'}`}>
            {isOverdue ? '⚠️ Overdue' : `📌 ${Math.abs(days)} day${days === -1 || days === 1 ? '' : 's'} left`}
          </div>
        )}
      </div>
    </Link>
  );
};

export default TaskCard;


