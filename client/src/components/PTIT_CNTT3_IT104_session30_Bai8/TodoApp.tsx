import React, { useEffect, useState } from 'react'
import type { Todo } from '../../apis/types';
import api from '../../apis/api';
import AddTodo from '../PTIT_CNTT3_IT104_session30_Bai5/AddTodo';
import EditTodoModal from './EditTodoModal';

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

    const fetchTodos = async () => {
       const res = await api.get<Todo[]>("/todos");
       setTodos(res.data);
    };

    const handleToggle = async (id: number, completed: boolean) => {
       await api.patch(`/todos/${id}`, { completed });
       fetchTodos();
    };

    const handleEdit = (todo: Todo) => {
       setEditingTodo(todo);
    };

    useEffect(() => {
       fetchTodos();
    }, []);

  return (
    <div className="max-w-lg mx-auto bg-gray-50 p-6 rounded-lg shadow relative">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>

      <AddTodo todos={todos} onAdded={fetchTodos} />

      <div className="mt-4">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onEdit={handleEdit} />
        ))}
      </div>

      {/* Modal sửa công việc */}
      {editingTodo && (
        <EditTodoModal
          todo={editingTodo}
          todos={todos}
          onClose={() => setEditingTodo(null)}
          onUpdated={fetchTodos}
        />
      )}
    </div>
  )
}
