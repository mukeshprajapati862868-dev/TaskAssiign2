import React from 'react';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import '../styles/TaskStatus.css';

const TaskStatus = ({ status, onChange, disabled = false }) => {
  const statuses = [
    { value: 'pending', label: 'Pending', icon: AlertCircle, color: '#F59E0B' },
    { value: 'inProgress', label: 'In Progress', icon: Clock, color: '#3B82F6' },
    { value: 'completed', label: 'Completed', icon: CheckCircle, color: '#10B981' },
  ];

  return (
    <div className="task-status-container">
      <div className="status-options">
        {statuses.map((s) => {
          const IconComponent = s.icon;

          return (
            <button
              key={s.value}
              className={`status-btn ${status === s.value ? 'active' : ''}`}
              onClick={() => onChange(s.value)}
              disabled={disabled}
              style={{
                backgroundColor: status === s.value ? s.color : 'transparent',
                borderColor: s.color,
              }}
            >
              <IconComponent size={18} />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default TaskStatus;
