import { useEffect, useState } from "react";
import { addQuestion, updateQuestion, getQuestionById,} from "../../api/adminQuestionsApi";
const EMPTY_FORM = {questionText: "",optionA: "",optionB: "",optionC: "",optionD: "",correctAnswer: "A",category: "",difficulty: "easy",};

const valueToOptionKey = (options, correctValue) => {
  const index = options.findIndex(opt => opt === correctValue);
  if (index === -1) return "A"; // fallback
  return ["A", "B", "C", "D"][index];
};

const QuestionFormModal = ({ open, onClose, initialData, onSuccess }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const isEdit = Boolean(initialData?.id);

  useEffect(() => {
    if (!open) return;

    const loadQuestion = async () => {
      try {
        if (isEdit) {
          const data = await getQuestionById(initialData.id);
          setForm({questionText: data.question || "",optionA: data.options?.[0] || "",optionB: data.options?.[1] || "",optionC: data.options?.[2] || "",optionD: data.options?.[3] || "",correctAnswer: valueToOptionKey(data.options || [], data.correctAnswer),category: data.category || "",difficulty: data.difficulty || "easy",});
        } else {
          setForm(EMPTY_FORM);
        }
        setError("");
      } catch {
        setError("Failed to load question details");
      }
    };

    loadQuestion();
  }, [open, isEdit, initialData]);

  if (!open) return null;

  const handleChange = (e) => {setForm({ ...form, [e.target.name]: e.target.value });};

const validate = () => {
  if (!form.questionText.trim()) return "Question is required";
  if (!form.category.trim()) return "Category is required";

const options = [form.optionA.trim(),form.optionB.trim(),form.optionC.trim(),form.optionD.trim(),];

  if (options.some(opt => !opt)) {
    return "All four options (A, B, C, D) are required";
  }

const correctOpt = form[`option${form.correctAnswer}`];
  if (!correctOpt?.trim()) {
    return "Correct answer option is empty";
  }

  return null;
};

  const handleSubmit = async (e) => {
    e.preventDefault();

  const validationError = validate();
  if (validationError) {
    setError(validationError);
    return;
  }

  const options = [form.optionA.trim(),form.optionB.trim(),form.optionC.trim(),form.optionD.trim(),];

  const correctAnswerValue = form[`option${form.correctAnswer}`].trim();

  const payload = {question: form.questionText.trim(),options,correctAnswer: correctAnswerValue,difficulty: form.difficulty.toUpperCase(),category: form.category.toUpperCase(),};

  setLoading(true);
  try {
    if (isEdit) {
      await updateQuestion(initialData.id, payload);
    } else {
      await addQuestion(payload);
    }
    onSuccess();
    onClose();
  } catch (err) {
    setError("Failed to save question");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white w-[95%] sm:w-full sm:max-w-xl rounded-lg p-4 sm:p-6 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-xl font-semibold mb-4">{isEdit ? "Edit Question" : "Add Question"}</h3>
        {error && <p className="text-red-600 mb-3">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-3">
          <textarea name="questionText" value={form.questionText} onChange={handleChange} placeholder="Question text" className="w-full border p-2 rounded min-h-20 sm:min-h-30"/>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {["A", "B", "C", "D"].map((opt) => ( <input key={opt} name={`option${opt}`} value={form[`option${opt}`]} onChange={handleChange} placeholder={`Option ${opt}`} className="w-full border p-2 rounded"/>))}
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <select name="correctAnswer" value={form.correctAnswer} onChange={handleChange} className="border p-2 rounded flex-1">{["A", "B", "C", "D"].map((o) => (<option key={o} value={o}>{o}</option>))}</select>

            <select name="difficulty" value={form.difficulty} onChange={handleChange} className="border p-2 rounded flex-1">
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <input name="category" value={form.category} onChange={handleChange} placeholder="Category" className="w-full border p-2 rounded"/>

          <div className="flex flex-col sm:flex-row sm:justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="w-full sm:w-auto px-4 py-2 border rounded">Cancel</button>
            <button type="submit" disabled={loading} className="w-full sm:w-auto px-4 py-2 bg-blue-600 text-white rounded">{loading ? "Saving..." : "Save"}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuestionFormModal;