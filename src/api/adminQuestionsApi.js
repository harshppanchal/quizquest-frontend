import api from "./axios";
export const fetchQuestions = (params) => api.get("/admin/questions", { params });
export const getQuestionById = async (id) => { const res = await api.get(`/admin/questions/${id}`); return res.data;};
export const addQuestion = (payload) => api.post("/admin/questions", payload);
export const updateQuestion = (id, payload) => api.put(`/admin/questions/${id}`, payload);
export const deleteQuestion = (id) => api.delete(`/admin/questions/${id}`);