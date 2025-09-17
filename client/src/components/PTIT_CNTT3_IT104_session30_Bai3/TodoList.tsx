import React, { useEffect, useState } from 'react'
import type { Todo } from '../../apis/types';
import { FaTrash, FaEdit } from "react-icons/fa";

export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);

    useEffect(() => {
      const fetchTodos = async () => {
        try {
          const res = await api.get<Todo[]>("/todos");
          setTodos(res.data);
        } catch (error) {
           console.error("Lỗi khi gọi API:", error);
        }
      };
      fetchTodos();
    }, []);
  return (
    <div
      className="max-h-[300px] overflow-y-auto border rounded-lg p-2"
      style={{ width: "400px" }}
    >
      {todos.slice(0, 5).map((todo) => (
        <div
          key={todo.id}
          className="flex items-center justify-between p-2 border rounded mb-2"
        >
          <div className="flex items-center gap-2">
            <input type="checkbox" checked={todo.completed} readOnly />
            <span className={todo.completed ? "line-through" : ""}>
              {todo.title}
            </span>
          </div>

          <div className="flex gap-3 text-lg">
            <button className="text-yellow-500 hover:text-yellow-600">
              <FaEdit />
            </button>
            <button className="text-red-500 hover:text-red-600">
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
