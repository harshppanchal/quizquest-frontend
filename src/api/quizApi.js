import api from "./axios";

export const startQuiz = async ({ category, difficulty, numberOfQuestions }) => {
  const res = await api.post("/quiz/start", {
    category,
    difficulty,
    numberOfQuestions,
  });
  return res.data;
};

export const submitQuiz = async (payload) => {
  const res = await api.post("/quiz/submit", payload);
  return res.data;
};