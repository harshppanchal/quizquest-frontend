import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { startQuiz, submitQuiz } from "../api/quizApi";

const QuizAttempt = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const difficulty = searchParams.get("difficulty");
  const category = searchParams.get("category");
  const numberOfQuestions = Number(searchParams.get("size"));

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const isAllAnswered = totalQuestions > 0 && answeredCount === totalQuestions;

useEffect(() => {
  if (!category ||!difficulty ||!numberOfQuestions ||numberOfQuestions <= 0 ||Number.isNaN(numberOfQuestions)) {
    navigate("/quiz/start");
    return;
  }

  const loadQuestions = async () => {
    try {
     const data = await startQuiz({category,difficulty,numberOfQuestions,});
      setQuestions(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  loadQuestions();
}, [category, difficulty, numberOfQuestions, navigate]);

  const handleOptionSelect = (questionId, optionValue) => {
  setAnswers(prev => ({
    ...prev,
    [questionId]: optionValue, 
  }));
};

  const handleSubmitQuiz = async () => {
  try {
    const payload = {difficulty,category,answers,};
    const result = await submitQuiz(payload);
    navigate("/result", {state: {score: result.score,totalQuestions: result.totalQuestions,difficulty,},});
  } catch (err) {
    console.error("Submit failed", err);
  }
};

  if (loading) {
    return <p className="text-center mt-10">Loading quiz...</p>;
  }

  if (error) {
    return <p className="text-center mt-10 text-red-500">{error}</p>;
  }

  if (questions.length === 0) {
    return (
      <p className="text-center mt-10">No questions found for this selection</p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-2 text-center">Quiz Attempt</h2>

        <p className="text-center text-sm mb-6">
          <span className="font-medium">{category.toUpperCase()}</span> |{" "}
          <span className="font-medium">{difficulty}</span>
        </p>

        {questions.map((q, index) => (
          <div key={q.id} className="bg-white p-4 rounded-lg shadow mb-4">
            <p className="font-medium mb-3">{index + 1}. {q.question}</p>

            {q.options.map((opt, idx) => (
            <label key={idx} className="flex items-center gap-2">
            <input type="radio" name={`question-${q.id}`} checked={answers[q.id] === opt} onChange={() => handleOptionSelect(q.id, opt)}/>{opt}</label>))}
          </div>
        ))}

        <button onClick={handleSubmitQuiz} disabled={!isAllAnswered} className={`mt-6 w-full py-2 rounded text-white ${   isAllAnswered     ? "bg-green-600 hover:bg-green-700"     : "bg-gray-400 cursor-not-allowed" }`}>Submit Quiz</button>
      </div>
    </div>
  );
};

export default QuizAttempt;