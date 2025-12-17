import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useAuth } from '../context/useAuth';
import { createTask } from '../utils/taskUtils';
import '../styles/CreateTask.css';

const CreateTask = ({ onTaskCreated = null }) => {
  const { user, users } = useAuth();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    assignedTo: '',
    assignedTeamMember: '',
  });

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Task description is required';
    }

    if (!formData.dueDate) {
      newErrors.dueDate = 'Due date is required';
    }

    if (!formData.assignedTo) {
      newErrors.assignedTo = 'Please assign the task to a team member';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleAssigneeChange = (e) => {
    const selectedId = e.target.value;
    const selectedUser = users.find(u => u.id === selectedId);
    setFormData(prev => ({
      ...prev,
      assignedTo: selectedId,
      assignedTeamMember: selectedUser ? selectedUser.fullName : '',
    }));
    if (errors.assignedTo) {
      setErrors(prev => ({
        ...prev,
        assignedTo: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newTask = createTask({
      ...formData,
      createdBy: user.id,
      createdByName: user.fullName,
      status: 'pending',
    });

    if (onTaskCreated) {
      onTaskCreated(newTask);
    } else {
      navigate('/dashboard');
    }
  };

  // Include all users in the assign dropdown (allow assigning to self)
  const otherUsers = users || [];

  return (
    <div className="create-task-container">
      <form className="create-task-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>Create New Task</h2>
          <p>Assign work to your team members</p>
        </div>

        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title"
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter task description"
            rows="4"
            className={errors.description ? 'input-error' : ''}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="dueDate">Due Date</label>
            <input
              type="date"
              id="dueDate"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className={errors.dueDate ? 'input-error' : ''}
            />
            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="assignedTo">Assign To</label>
          <select
            id="assignedTo"
            value={formData.assignedTo}
            onChange={handleAssigneeChange}
            className={errors.assignedTo ? 'input-error' : ''}
          >
            <option value="">Select a team member</option>
            {otherUsers.map(u => (
              <option key={u.id} value={u.id}>
                {u.fullName} {u.id === user.id ? '(You)' : ''}
              </option>
            ))}
          </select>
          {errors.assignedTo && <span className="error-message">{errors.assignedTo}</span>}
        </div>

        <button type="submit" className="submit-btn">
          <Plus size={20} />
          Create Task
        </button>
      </form>
    </div>
  );
};

export default CreateTask;


























































