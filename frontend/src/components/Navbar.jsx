import { SquareCheckBig, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    toast.success("Logged out successfully");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 text-indigo-600">
        <SquareCheckBig size={28} />
        <h1 className="text-xl font-bold">TaskFlow</h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="hidden sm:block text-gray-600">
          {user?.fullname}
        </span>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 cursor-pointer"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;