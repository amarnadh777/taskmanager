import { useState } from "react";
import toast from "react-hot-toast";

import Navbar from "../components/Navbar";
import TaskStats from "../components/TaskStats";
import TaskForm from "../components/TaskForm";
import TaskFilter from "../components/TaskFilter";
import TaskList from "../components/TaskList";
import { createTask,getAllTasks,updateTaskStatus,updateTask,deleteTask} from "../service/taskServices";
import { useEffect } from "react";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
const [loading, setLoading] = useState(true);
  // Create Task
 const handleAddTask = async ({ title, description, priority }) => {
  try {
    const data = await createTask({
      title,
      description,
      priority,
    });

    if (data.success) {
      setTasks((prev) => [data.task, ...prev]);

      setFilter("all");

      toast.success(
        data.message || "Task created successfully"
      );

      return true;
    }

    toast.error(data.message || "Failed to create task");

    return false;

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to create task"
    );

    return false;
  }
};
const fetchTasks = async () => {
  try {
    setLoading(true);

    const data = await getAllTasks();

    if (data.success) {
      setTasks(data.tasks);
    } else {
      toast.error(data.message || "Failed to fetch tasks");
    }

  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to fetch tasks"
    );
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  fetchTasks();
}, []);
  // Update Task Status
 const handleUpdateStatus = async (id, status) => {
  try {
    const data = await updateTaskStatus(id, status);

    if (data.success) {
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? data.task : task
        )
      );

      toast.success(
        data.message || "Task status updated successfully"
      );
    } else {
      toast.error(data.message || "Failed to update status");
    }
  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to update task status"
    );
  }
};

  // Update Task Details
  const handleEditTask = async (id, updates) => {
    try {
      const data = await updateTask(id, updates);

      if (data.success) {
        setTasks((prev) =>
          prev.map((task) =>
            task._id === id ? data.task : task
          )
        );

        toast.success(
          data.message || "Task updated successfully"
        );
        return true;
      }

      toast.error(data.message || "Failed to update task");
      return false;
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to update task"
      );
      return false;
    }
  };

  // Delete Task
const handleDeleteTask = async (id) => {
  try {
    const data = await deleteTask(id);

    if (data.success) {
      setTasks((prev) =>
        prev.filter((task) => task._id !== id)
      );

      toast.success(
        data.message || "Task deleted successfully"
      );
    } else {
      toast.error(data.message || "Failed to delete task");
    }

  } catch (error) {
    toast.error(
      error.response?.data?.message ||
      "Failed to delete task"
    );
  }
};

  // Filter Tasks
  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = filter === "all" || task.status === filter;
    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesStatus && matchesPriority;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 space-y-6">

        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            My Tasks
          </h1>

          <p className="text-gray-500 mt-1">
            Manage and organize your daily tasks.
          </p>
        </div>

        {/* Statistics */}
        <TaskStats tasks={tasks} />

        {/* Create Task */}
        <TaskForm onAddTask={handleAddTask} />

        {/* Filters */}
        <TaskFilter
          filter={filter}
          setFilter={setFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
        />

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          onUpdateStatus={handleUpdateStatus}
          onDeleteTask={handleDeleteTask}
          onEditTask={handleEditTask}
        />

      </main>
    </div>
  );
};

export default Dashboard;