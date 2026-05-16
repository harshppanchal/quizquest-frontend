import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const QuizResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { score, totalQuestions, difficulty } =  location.state || {};

  useEffect(() => {
  if (!location.state) {
    navigate("/quiz/start");
  }
}, [location.state, navigate]);

  if (score === undefined) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm md:max-w-md bg-white p-6 md:p-8 rounded-lg shadow text-center">
        <h2 className="text-2xl font-semibold mb-4">Quiz Result</h2>
        <p className="text-sm text-gray-600 mb-2">Difficulty:{" "}<span className="font-medium capitalize">{difficulty}</span></p>
        <p className="text-xl font-semibold mb-6">Score: {score} / {totalQuestions}</p>
        <button onClick={() => navigate("/quiz/start")} className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">Play Again</button>
      </div>
    </div>
  );
};

export default QuizResult;