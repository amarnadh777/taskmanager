import { Trash2, Circle, CircleCheck, Pencil, LoaderCircle } from "lucide-react";
import EditTaskModal from "./EditTaskModal";
import { useRef, useState } from "react";

const TaskCard = ({ task, onUpdateStatus, onDeleteTask, onEditTask }) => {
  const statusColors = {
    todo: "bg-gray-100 text-gray-600",
    "in-progress": "bg-orange-100 text-orange-600",
    completed: "bg-green-100 text-green-600",
  };

  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteInProgress = useRef(false);

  const handleDelete = async () => {
    if (deleteInProgress.current) return;

    deleteInProgress.current = true;
    setIsDeleting(true);

    try {
      await onDeleteTask(task._id);
    } finally {
      deleteInProgress.current = false;
      setIsDeleting(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap items-center gap-4">

      {task.status === "completed" ? (
        <CircleCheck size={22} className="text-green-500" />
      ) : (
        <Circle size={22} className="text-gray-400" />
      )}

      <div className="flex-1 min-w-0">
        <h3
          className={`font-medium break-words ${
            task.status === "completed"
              ? "line-through text-gray-400"
              : "text-gray-800"
          }`}
        >
          {task.title}
        </h3>
        {task.description && (
          <p
            className={`mt-1 text-sm break-words ${
              task.status === "completed"
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            {task.description}
          </p>
        )}
        {task.priority && (
          <span
            className={`inline-block mt-2 px-2 py-1 rounded-md text-xs font-medium ${
              task.priority === "high"
                ? "bg-red-100 text-red-600"
                : task.priority === "low"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)} priority
          </span>
        )}
      </div>
      {isEditing && (
        <EditTaskModal
          task={task}
          onClose={() => setIsEditing(false)}
          onEditTask={onEditTask}
        />
      )}
      {/* Update Status */}
      <select
        value={task.status}
        onChange={(e) =>
          onUpdateStatus(task._id, e.target.value)
        }
        className={`px-3 py-2 rounded-lg text-sm outline-none cursor-pointer ${
          statusColors[task.status]
        }`}
      >
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          aria-label={`Edit ${task.title}`}
          className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg cursor-pointer"
        >
          <Pencil size={18} />
        </button>

        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          aria-label={isDeleting ? `Deleting ${task.title}` : `Delete ${task.title}`}
          className="text-red-500 hover:bg-red-50 p-2 rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isDeleting ? (
            <LoaderCircle size={18} className="animate-spin" />
          ) : (
            <Trash2 size={18} />
          )}
        </button>
      </div>
    </div>
  );
};

export default TaskCard;