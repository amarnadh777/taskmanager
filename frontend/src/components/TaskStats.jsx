import {
  ClipboardList,
  Clock,
  LoaderCircle,
  CircleCheck,
} from "lucide-react";

const TaskStats = ({ tasks }) => {
  const stats = [
    {
      title: "Total Tasks",
      count: tasks.length,
      icon: ClipboardList,
      color: "text-indigo-600",
    },
    {
      title: "To Do",
      count: tasks.filter((task) => task.status === "todo").length,
      icon: Clock,
      color: "text-gray-500",
    },
    {
      title: "In Progress",
      count: tasks.filter((task) => task.status === "in-progress").length,
      icon: LoaderCircle,
      color: "text-orange-500",
    },
    {
      title: "Completed",
      count: tasks.filter((task) => task.status === "completed").length,
      icon: CircleCheck,
      color: "text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="bg-white border border-gray-200 rounded-xl p-5"
        >
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">
              {stat.title}
            </p>

            <stat.icon size={22} className={stat.color} />
          </div>

          <h2 className="text-3xl font-bold mt-3">
            {stat.count}
          </h2>
        </div>
      ))}
    </div>
  );
};

export default TaskStats;