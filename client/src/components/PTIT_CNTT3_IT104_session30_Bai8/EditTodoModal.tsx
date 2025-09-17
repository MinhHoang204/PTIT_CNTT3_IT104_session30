import { useState } from "react";
import api from "../../apis/api";
import { Todo } from "../../apis/types";

interface EditTodoModalProps {
  todo: Todo | null;
  todos: Todo[];
  onClose: () => void;
  onUpdated: () => void;
}

const EditTodoModal = ({ todo, todos, onClose, onUpdated }: EditTodoModalProps) => {
  const [title, setTitle] = useState(todo?.title || "");
  const [error, setError] = useState("");

  if (!todo) return null;

  const handleUpdate = async () => {
    if (!title.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (todos.some((t) => t.id !== todo.id && t.title.toLowerCase() === title.toLowerCase())) {
      setError("Tên công việc đã tồn tại");
      return;
    }

    await api.patch(`/todos/${todo.id}`, { title });
    onUpdated();
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-lg font-semibold mb-4">Sửa công việc</h2>
        <input
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          className="w-full border px-3 py-2 rounded mb-2"
        />
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="flex justify-end gap-2">
          <button
            className="px-4 py-2 rounded bg-gray-300"
            onClick={onClose}
          >
            Hủy
          </button>
          <button
            className="px-4 py-2 rounded bg-blue-500 text-white"
            onClick={handleUpdate}
          >
            Cập nhật
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditTodoModal;