import { ClipboardList } from "lucide-react";
import TaskCard from "./TaskCard";

const TaskList = ({
  tasks,
  onUpdateStatus,
  onDeleteTask,
  onEditTask
}) => {
  if (tasks.length === 0) {
    return (
      <div className="bg-white border border-dashed border-gray-300 rounded-xl py-12 flex flex-col items-center">
        <ClipboardList size={45} className="text-gray-300" />

        <h3 className="text-lg font-semibold text-gray-600 mt-4">
          No tasks found
        </h3>

        <p className="text-sm text-gray-400 mt-1">
          Add a new task or change your filter.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onUpdateStatus={onUpdateStatus}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </div>
  );
};

export default TaskList;