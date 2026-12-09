import { useState } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

const EditTaskModal = ({ task, onClose, onEditTask }) => {
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || "",
    priority: task.priority || "medium",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!form.title.trim()) {
      return toast.error("Task title is required");
    }

    try {
      setLoading(true);

      const success = await onEditTask(task._id, {
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
      });

      if (success) {
        onClose();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-task-title"
        className="bg-white rounded-2xl w-full max-w-lg shadow-xl"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h2 id="edit-task-title" className="text-xl font-bold">
            Edit Task
          </h2>

          <button
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="text-gray-500 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5">

            {/* Title */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Task title
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={200}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            {/* Priority */}
            <div>
              <label
                htmlFor={`edit-priority-${task._id}`}
                className="block text-sm font-medium mb-2"
              >
                Priority
              </label>
              <select
                id={`edit-priority-${task._id}`}
                name="priority"
                value={form.priority}
                onChange={handleChange}
                disabled={loading}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 p-6">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="border border-gray-300 rounded-lg px-5 py-2.5 cursor-pointer"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg px-5 py-2.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditTaskModal;