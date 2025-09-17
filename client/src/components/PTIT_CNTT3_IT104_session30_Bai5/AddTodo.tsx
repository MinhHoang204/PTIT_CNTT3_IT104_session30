import { useState, useRef } from "react";
import api from "../../apis/api";
import { Todo } from "../../apis/types";

interface AddTodoProps {
  todos: Todo[];
  onAdded: () => void; 
}

const AddTodo = ({ todos, onAdded }: AddTodoProps) => {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleAdd = async () => {
    if (!title.trim()) {
      setError("Tên công việc không được để trống.");
      return;
    }

    const isDuplicate = todos.some(
      (t) => t.title.toLowerCase() === title.trim().toLowerCase()
    );
    if (isDuplicate) {
      setError("Tên công việc không được trùng.");
      return;
    }

    try {
      await api.post("/todos", {
        title: title.trim(),
        completed: false,
      });

      setTitle("");
      setError("");
      inputRef.current?.focus();

      onAdded();
    } catch (err) {
      console.error("Lỗi khi thêm công việc:", err);
    }
  };

  return (
    <div className="bg-white shadow p-4 rounded-lg mb-4">
      <input
        ref={inputRef}
        type="text"
        placeholder="Nhập tên công việc"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setError(""); 
        }}
        className={`w-full border rounded p-2 mb-1 focus:outline-none ${
          error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      <button
        onClick={handleAdd}
        className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
      >
        Thêm công việc
      </button>
    </div>
  );
};

export default AddTodo;