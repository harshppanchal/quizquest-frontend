import { useNavigate } from "react-router-dom";
import { useState } from "react";

const QuizStart = () => {
const navigate = useNavigate();
const [difficulty, setDifficulty] = useState("easy");
const [subject, setSubject] = useState("html");
const [size, setSize] = useState(5);
const startQuiz = () => {navigate(`/quiz/attempt?difficulty=${difficulty}&category=${subject}&size=${size}`);};

return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold text-center mb-6">Start Quiz</h2>

        <div className="space-y-4">
          <p>Subject</p>
          <select value={subject} onChange={e => setSubject(e.target.value)}>
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="js">JavaScript</option>
            <option value="react">React</option>
          </select>

          <p>Difficulty</p>
          <select value={difficulty} onChange={e => setDifficulty(e.target.value)}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          
          <p>No. of questions</p>
          <input  type="number"  min={1}  value={size}  onChange={e => setSize(Number(e.target.value))}/>

          <br></br>
          <button onClick={startQuiz}>Start Quiz</button>
        </div>
      </div>
    </div>
  );
};

export default QuizStart;