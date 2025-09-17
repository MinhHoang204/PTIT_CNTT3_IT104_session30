import React, { useEffect, useState } from 'react'
import api from '../../apis/api';
import type { Todo } from '../../apis/types';
import Loading from './Loading';
import AddTodo from '../PTIT_CNTT3_IT104_session30_Bai5/AddTodo';
import TodoList from '../PTIT_CNTT3_IT104_session30_Bai4/TodoList';

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTodos = async () => {
      try {
        setLoading(true); 
        const res = await api.get<Todo[]>("/todos");
        setTodos(res.data);
      } catch (err) {
        console.error("Lỗi khi load công việc:", err);
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      fetchTodos();
    }, []);
  return (
    <div className="max-w-lg mx-auto bg-gray-50 p-6 rounded-lg shadow relative">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>
      {loading && <Loading />}
      <AddTodo todos={todos} onAdded={fetchTodos} />
      <TodoList todos={todos} onChange={fetchTodos} />
    </div>
  )
}
