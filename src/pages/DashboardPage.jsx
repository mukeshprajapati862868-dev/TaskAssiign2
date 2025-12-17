import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { getTasks } from '../utils/taskUtils';
import ReminderNotification from '../components/ReminderNotification';
import TaskList from '../components/TaskList';
import '../styles/DashboardPage.css';

const DashboardPage = () => {
  const { user } = useAuth();
  const tasks = getTasks();

  const stats = useMemo(() => {
    const userTasks = tasks.filter(t => t.assignedTo === user.id);
    const pending = userTasks.filter(t => t.status === 'pending').length;
    const inProgress = userTasks.filter(t => t.status === 'inProgress').length;
    const completed = userTasks.filter(t => t.status === 'completed').length;

    return {
      total: userTasks.length,
      pending,
      inProgress,
      completed,
      completionRate: userTasks.length > 0
        ? Math.round((completed / userTasks.length) * 100)
        : 0,
    };
  }, [tasks, user.id]);

  const userTasks = tasks.filter(t => t.assignedTo === user.id);

  return (
    <div className="dashboard-page">
      <ReminderNotification />

      <div className="dashboard-header">
        <div className="header-content">
          <h1>Welcome, {user.fullName}! 👋</h1>
          <p>Here's your task overview</p>
        </div>
        <Link to="/create-task" className="create-task-btn">
          <Plus size={20} />
          Create Task
        </Link>
      </div>

      <div className="stats-grid">
        <div className="stat-card total">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <p className="stat-label">Total Tasks</p>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>

        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <p className="stat-label">Pending</p>
            <p className="stat-value">{stats.pending}</p>
          </div>
        </div>

        <div className="stat-card inprogress">
          <div className="stat-icon">🔄</div>
          <div className="stat-content">
            <p className="stat-label">In Progress</p>
            <p className="stat-value">{stats.inProgress}</p>
          </div>
        </div>

        <div className="stat-card completed">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <p className="stat-label">Completed</p>
            <p className="stat-value">{stats.completed}</p>
          </div>
        </div>

        <div className="stat-card completion-rate">
          <div className="stat-icon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <p className="stat-label">Completion Rate</p>
            <p className="stat-value">{stats.completionRate}%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <TaskList tasks={userTasks} title="Your Tasks" />
      </div>
    </div>
  );
};

export default DashboardPage;
