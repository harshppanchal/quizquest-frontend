import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const { role, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-gray-900 text-white px-4 py-3">
      
      <div className="flex justify-between items-center">
        <h1 className="font-semibold text-lg">QuizQuest</h1>

        <button className="sm:hidden text-2xl" onClick={() => setOpen(!open)}>☰</button>

        <div className="hidden sm:flex gap-4 items-center">
          {!isAuthenticated && (
            <>
              <Link to="/login" className="hover:text-gray-300">Login</Link>
              <Link to="/register" className="hover:text-gray-300">Register</Link>
            </>
          )}

          {role === "ADMIN" && (
            <>
              <Link to="/admin/questions" className="hover:text-gray-300">Questions</Link>
              <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
            </>
          )}

          {role === "USER" && (
            <>
              <Link to="/quiz/start" className="hover:text-gray-300">Start Quiz</Link>
              <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded">Logout</button>
            </>
          )}
        </div>
      </div>

      {open && (
        <div className="sm:hidden mt-4 flex flex-col gap-3 border-t border-gray-700 pt-3">
          {!isAuthenticated && (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
            </>
          )}

          {role === "ADMIN" && (
            <>
              <Link to="/admin/questions" onClick={() => setOpen(false)}>Questions</Link>
              <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded text-left">Logout</button>
            </>
          )}

          {role === "USER" && (
            <>
              <Link to="/quiz/start" onClick={() => setOpen(false)}>Start Quiz</Link>
              <button onClick={handleLogout} className="bg-red-600 px-3 py-1 rounded text-left">Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;