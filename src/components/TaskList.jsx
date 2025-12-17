import React, { useState, useMemo } from 'react';
import { Search, Filter } from 'lucide-react';
import TaskCard from './TaskCard';
import '../styles/TaskList.css';

const TaskList = ({ tasks, title = 'Tasks' }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const title = (task.title || '').toLowerCase();
      const description = (task.description || '').toLowerCase();
      const q = searchQuery.toLowerCase();

      const matchesSearch = title.includes(q) || description.includes(q);
      const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, searchQuery, filterStatus, filterPriority]);

  return (
    <div className="task-list-container">
      <div className="list-header">
        <h2>{title}</h2>
        <p className="task-count">{filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}</p>
      </div>

      <div className="list-controls">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <Filter size={20} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="inProgress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="task-grid">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))
        ) : (
          <div className="no-tasks">
            <p>📭 No tasks found</p>
            <p className="no-tasks-subtitle">
              {searchQuery ? 'Try adjusting your search query' : 'Create your first task to get started'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskList;
