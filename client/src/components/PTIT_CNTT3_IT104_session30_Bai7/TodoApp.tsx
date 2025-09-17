import React, { useEffect, useState } from 'react'
import type { Todo } from '../../apis/types';
import api from '../../apis/api';
import AddTodo from '../PTIT_CNTT3_IT104_session30_Bai5/AddTodo';
import TodoItem from './TodoItem';

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [showModal, setShowModal] = useState(false);

    const fetchTodos = async () => {
      const res = await api.get<Todo[]>("/todos");
      setTodos(res.data);
    };

    const handleToggle = async (id: number, completed: boolean) => {
      await api.patch(`/todos/${id}`, { completed });
      fetchTodos();
    };

    useEffect(() => {
      fetchTodos();
    }, []);

    useEffect(() => {
      if (todos.length > 0 && todos.every((t) => t.completed)) {
        setShowModal(true);
      }
    }, [todos]);
  return (
    <div className="max-w-lg mx-auto bg-gray-50 p-6 rounded-lg shadow relative">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>

      <AddTodo todos={todos} onAdded={fetchTodos} />

      <div className="mt-4">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-lg font-semibold mb-4">
               Hoàn thành công việc
            </h2>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => setShowModal(false)}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
