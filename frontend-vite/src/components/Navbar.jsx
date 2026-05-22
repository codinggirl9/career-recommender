import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar({ userId, onLogout }) {
  const navigate = useNavigate();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-md px-6 py-3 flex justify-between items-center transition-all">
      <h1 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
        Career Recommender
      </h1>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded-lg bg-gray-200 dark:bg-gray-700 hover:scale-105 transition"
        >
          {dark ? "☀️" : "🌙"}
        </button>

        <span className="text-sm opacity-80">
          {userId?.slice(0, 8)}...
        </span>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 hover:scale-105 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
