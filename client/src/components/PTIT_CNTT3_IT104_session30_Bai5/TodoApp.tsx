import { useEffect, useState } from "react";
import api from "../../apis/api";
import { Todo } from "../../apis/types";
import AddTodo from "./AddTodo";
import TodoList from "../PTIT_CNTT3_IT104_session30_Bai4/TodoList";

const TodoApp = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    try {
      const res = await api.get<Todo[]>("/todos");
      setTodos(res.data);
    } catch (err) {
      console.error("Lỗi khi load công việc:", err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="max-w-lg mx-auto bg-gray-50 p-6 rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-4 text-center">Quản lý công việc</h1>

      <AddTodo todos={todos} onAdded={fetchTodos} />
      <TodoList todos={todos} onChange={fetchTodos} />
    </div>
  );
};

export default TodoApp;