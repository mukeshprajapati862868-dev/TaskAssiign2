import React, { useEffect, useState } from 'react';
import { AlertCircle, Clock, X } from 'lucide-react';
import { isDeadlineSoon, isDeadlineOverdue, daysUntilDeadline, getTasks } from '../utils/taskUtils';
import { useAuth } from '../context/useAuth';
import '../styles/ReminderNotification.css';

const ReminderNotification = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) return;

    const checkDeadlines = () => {
      const tasks = getTasks();
      const userTasks = tasks.filter(t => t.assignedTo === user.id);

      const newNotifications = userTasks
        .filter(task => task.status !== 'completed' && (isDeadlineSoon(task.dueDate) || isDeadlineOverdue(task.dueDate)))
        .map(task => ({
          id: task.id,
          title: task.title,
          days: daysUntilDeadline(task.dueDate),
          isOverdue: isDeadlineOverdue(task.dueDate),
        }));

      setNotifications(newNotifications);
    };

    checkDeadlines();
    const interval = setInterval(checkDeadlines, 60000);

    return () => clearInterval(interval);
  }, [user]);

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="notification-container">
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`notification ${notification.isOverdue ? 'overdue' : 'warning'}`}
        >
          <div className="notification-content">
            {notification.isOverdue ? (
              <AlertCircle className="notification-icon overdue-icon" />
            ) : (
              <Clock className="notification-icon warning-icon" />
            )}
            <div className="notification-text">
              <p className="notification-title">{notification.title}</p>
              <p className="notification-message">
                {notification.isOverdue
                  ? `Overdue by ${Math.abs(notification.days)} day${notification.days === -1 ? '' : 's'}`
                  : `Due in ${notification.days} day${notification.days === 1 ? '' : 's'}`}
              </p>
            </div>
          </div>
          <button
            className="close-btn"
            onClick={() => removeNotification(notification.id)}
          >
            <X size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ReminderNotification;
