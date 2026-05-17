import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { jwtDecode } from "jwt-decode";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const expired = params.get("expired");

  useEffect(() => {
    if (expired) {
      setError("Session expired. Please login again.");
    }
  }, [expired]);

  const from = location.state?.from?.pathname || "/quiz/start";

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Username and password are required");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {username,password,});
      const token = res.data?.data?.token;
      if (!token) {
        throw new Error("Invalid login response");
      }
      const decoded = jwtDecode(token);

const role =decoded.role ||  decoded.roles?.[0] ||  decoded.authorities?.[0];

login(token);

if (role === "ROLE_ADMIN" || role === "ADMIN") {
  navigate("/admin/questions", { replace: true });
} else {
  navigate("/quiz/start", { replace: true });
}
    } catch (err) {
  const status = err.response?.status;

  if (status === 404) {
    setError("User not found");
  } else if (status === 401) {
    setError("Invalid password");
  } else if (status === 403) {
    setError("Account is disabled");
  } else {
    setError(err.response?.data?.message || "Login failed");
  }
} finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm md:max-w-md bg-white p-6 md:p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>

        {error && (<p className="text-red-500 text-sm mb-4 text-center">{error}</p>)}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input  type="text"  value={username}  onChange={(e) => setUsername(e.target.value)}  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"  required/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input  type="password"  value={password}  onChange={(e) => setPassword(e.target.value)}  className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"  required/>
          </div>

          <button  type="submit"  disabled={loading}  className={`w-full py-2 rounded-md text-white transition ${    loading      ? "bg-gray-400 cursor-not-allowed"      : "bg-blue-600 hover:bg-blue-700"  }`}>{loading ? "Logging in..." : "Login"}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;