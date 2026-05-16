import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleRegister = async (e) => {
  e.preventDefault();
  setError("");
  if (!username.trim() || !email.trim() || !password.trim()) {
    setError("All fields are required");
    return;
  }
  if (password.length < 6) {
    setError("Password must be at least 6 characters long");
    return;
  }
  try {
    const res = await api.post("/auth/register", {username,email,password,});
    if (res.status === 200 || res.status === 201) {
      navigate("/login");
    }
  } catch (err) {
    const msg = err?.response?.data?.message || err?.response?.data || "Registration failed";
    setError(msg);
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm md:max-w-md bg-white p-6 md:p-8 rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-center mb-6">Register</h2>

        {error && (<p className="text-red-500 text-sm mb-4 text-center">{error}</p>)}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Username</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required/>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">Register</button>
        </form>
        </div>
    </div>
  );
};

export default Register;