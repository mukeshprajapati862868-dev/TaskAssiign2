// Task utility functions
export const getTasks = () => {
  const tasks = localStorage.getItem('tasks');
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = (tasks) => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

export const createTask = (taskData) => {
  const tasks = getTasks();
  const newTask = {
    id: Date.now().toString(),
    ...taskData,
    createdAt: new Date().toISOString(),
  };
  tasks.push(newTask);
  saveTasks(tasks);
  return newTask;
};

export const updateTask = (taskId, updates) => {
  const tasks = getTasks();
  const taskIndex = tasks.findIndex(t => t.id === taskId);
  if (taskIndex !== -1) {
    tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
    saveTasks(tasks);
    return tasks[taskIndex];
  }
  return null;
};

export const deleteTask = (taskId) => {
  const tasks = getTasks();
  const filteredTasks = tasks.filter(t => t.id !== taskId);
  saveTasks(filteredTasks);
};

export const getTasksByAssignee = (assigneeId) => {
  const tasks = getTasks();
  return tasks.filter(t => t.assignedTo === assigneeId);
};

// Date utility functions
export const formatDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const daysUntilDeadline = (deadlineDate) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineDate);
  deadline.setHours(0, 0, 0, 0);
  const diff = deadline.getTime() - today.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const isDeadlineSoon = (deadlineDate, daysThreshold = 3) => {
  const days = daysUntilDeadline(deadlineDate);
  return days <= daysThreshold && days > 0;
};

export const isDeadlineOverdue = (deadlineDate) => {
  return daysUntilDeadline(deadlineDate) < 0;
};

export const getUserName = (userId) => {
  if (!userId) return '';
  const usersRaw = localStorage.getItem('users');
  if (!usersRaw) return '';
  try {
    const users = JSON.parse(usersRaw);
    const u = users.find(x => x.id === userId);
    return u ? u.fullName : '';
  } catch (err) {
    return '';
  }
};
