import { useState, useRef } from "react";
import { Plus, X, LoaderCircle } from "lucide-react";
import toast from "react-hot-toast";

const TaskForm = ({ onAddTask }) => {
  const modalRef = useRef(null);

  const [form, setForm] = useState({
    title: "",
    description: "", 
     priority: "medium",
  });

  const [loading, setLoading] = useState(false);

  // Open modal
  const openModal = () => {
    modalRef.current.showModal();
  };

  // Close modal
  const closeModal = () => {
    if (!loading) {
      modalRef.current.close();
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Create task
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    if (!form.title.trim()) {
      return toast.error("Please enter a task title");
    }

    try {
      setLoading(true);

      const success = await onAddTask({
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
      });

      if (success) {
        setForm({
          title: "",
          description: "",
          priority: "medium",
        });

        modalRef.current.close();
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to create task"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Add Task Button */}
      <button
        onClick={openModal}
        className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg cursor-pointer transition"
      >
        <Plus size={20} />
        Add Task
      </button>

      {/* Create Task Modal */}
      <dialog
        ref={modalRef}
        aria-labelledby="task-modal-title"
        onCancel={(e) => {
          if (loading) e.preventDefault();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-0 shadow-xl backdrop:bg-black/40"
      >
        {/* Modal Header */}
        <div className="flex justify-between items-start border-b border-gray-200 p-6">
          <div>
            <h2
              id="task-modal-title"
              className="text-xl font-bold text-gray-900"
            >
              Create new task
            </h2>

            <p className="text-sm text-gray-500 mt-1">
              Add a new task to your task list.
            </p>
          </div>

          <button
            type="button"
            onClick={closeModal}
            disabled={loading}
            aria-label="Close modal"
            className="text-gray-500 hover:bg-gray-100 p-2 rounded-lg cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Task Form */}
        <form onSubmit={handleSubmit}>

          <div className="p-6 space-y-5">

            {/* Task Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Task title <span className="text-red-500">*</span>
              </label>

              <input
                id="title"
                type="text"
                name="title"
                placeholder="Enter task title"
                value={form.title}
                onChange={handleChange}
                maxLength={200}
                required
                disabled={loading}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                placeholder="Enter task description..."
                value={form.description}
                onChange={handleChange}
                rows={4}
                disabled={loading}
                className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
            </div>

            {/* Default Status */}
            <p className="text-sm text-gray-500">
              Default status: To Do
            </p>

            {/* Priority */}
            <div>
              <label
                htmlFor="priority"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Priority
              </label>

              <select
                id="priority"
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

          {/* Modal Footer */}
          <div className="flex justify-end gap-3 border-t border-gray-200 p-6">

            <button
              type="button"
              onClick={closeModal}
              disabled={loading}
              className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="animate-spin"
                  />
                  Creating...
                </>
              ) : (
                <>
                  <Plus size={18} />
                  Create Task
                </>
              )}
            </button>

          </div>
        </form>
      </dialog>
    </>
  );
};

export default TaskForm;