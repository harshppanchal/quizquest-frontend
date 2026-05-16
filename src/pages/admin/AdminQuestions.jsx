import { useEffect, useState } from "react";
import { getQuestionById,fetchQuestions, deleteQuestion } from "../../api/adminQuestionsApi";
import QuestionFormModal from "./QuestionFormModal";

const AdminQuestions = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchQuestions({ page, size: 10 });
      const content = Array.isArray(res.data?.content)? res.data.content  : [];
      setData(content);
      setTotalPages(res.data?.totalPages ?? 0);
    } catch {
      setError("Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [page]);

  const handleEdit = async (id) => {
    try {
      const fullQuestion = await getQuestionById(id);
      setEditingQuestion(fullQuestion);
      setModalOpen(true);
    } catch (err) {
      alert("Failed to load question details");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this question?")) return;
    try {
      await deleteQuestion(id);
      loadQuestions();
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center mb-4">
          <h2 className="text-2xl font-semibold">Manage Questions</h2>
          <button onClick={() => { setEditingQuestion(null); setModalOpen(true);}} className="px-4 py-2 bg-green-600 text-white rounded">+ Add Question</button>
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="hidden lg:block bg-white rounded shadow overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-3 text-left">Question</th>
                <th className="p-3">Category</th>
                <th className="p-3">Difficulty</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(data) && data.map((q) => ( 
                <tr key={q.id} className="border-t">
                  <td className="p-3">{q.question}</td>
                  <td className="p-3 text-center">{q.category}</td>
                  <td className="p-3 text-center">{q.difficulty}</td>
                  <td className="p-3 text-center space-x-2">
                    <button  onClick={() => handleEdit(q.id)} className="text-blue-600">Edit</button>
                    <button onClick={() => handleDelete(q.id)} className="text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
              {!loading && data.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-gray-500">No questions found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="block lg:hidden space-y-4">
          {Array.isArray(data) && data.map((q) => (
            <div key={q.id} className="bg-white p-4 rounded shadow">
              <p className="font-medium mb-2">{q.question}</p>
              <p className="text-sm">Category: {q.category}</p>
              <p className="text-sm mb-3">Difficulty: {q.difficulty}</p>
          
              <div className="flex gap-2">
                <button onClick={() => handleEdit(q.id)} className="flex-1 bg-blue-600 text-white py-2 rounded">Edit</button>
                <button onClick={() => handleDelete(q.id)} className="flex-1 bg-red-600 text-white py-2 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center mt-6">
          <button disabled={page === 0} onClick={() => setPage((p) => p - 1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Prev</button>
          <span className="text-sm">Page {page + 1} of {totalPages}</span>
          <button disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)} className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50">Next</button>
        </div>
      </div>

      <QuestionFormModal open={modalOpen} initialData={editingQuestion} onClose={() => setModalOpen(false)} onSuccess={loadQuestions}/>
    </div>
  );
};

export default AdminQuestions;