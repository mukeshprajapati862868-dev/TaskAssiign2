import React from 'react';
import { useNavigate } from 'react-router-dom';
import CreateTask from '../components/CreateTask';
import '../styles/CreateTaskPage.css';

const CreateTaskPage = () => {
  const navigate = useNavigate();

  const handleTaskCreated = () => {
    navigate('/dashboard');
  };

  return (
    <div className="create-task-page">
      <CreateTask onTaskCreated={handleTaskCreated} />
    </div>
  );
};

export default CreateTaskPage;
