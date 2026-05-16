import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import QuizStart from "./pages/QuizStart";
import QuizAttempt from "./pages/QuizAttempt";
import QuizResult from "./pages/QuizResult";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./component/ProtectedRoute";
import AdminQuestions from "./pages/admin/AdminQuestions";
import Navbar from "./component/Navbar";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
    
      <Route index element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      
      <Route element={<ProtectedRoute requiredRole="ADMIN" />}>
        <Route path="/admin/questions" element={<AdminQuestions />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path="/quiz/start" element={<QuizStart />} />
        <Route path="/quiz/attempt" element={<QuizAttempt />} />
        <Route path="/result" element={<QuizResult />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
    </>
  );
}

export default App;