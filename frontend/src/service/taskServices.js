import api from "./api";

// Create task
export const createTask = async (data) => {
  const response = await api.post("/tasks", data);
  return response.data;
};

// Get all tasks
export const getAllTasks = async () => {
  const response = await api.get("/tasks");
  return response.data;
};

// Update task status
export const updateTaskStatus = async (id, status) => {
  const response = await api.patch(`/tasks/${id}/status`, {
    status,
  });

  return response.data;
};

// Update task details
export const updateTask = async (id, data) => {
  const response = await api.patch(`/tasks/${id}`, data);
  return response.data;
};

// Delete task
export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data;
};