import { useState, useEffect } from "react";
import axios from "axios";
import TodoInput from "./TodoInput";
import TodoFilter from "./TodoFilter";
import TodoList from "./TodoList";
import { Task } from "../../apis/types";

const API_URL = "http://localhost:3000/tasks";

const TodoApp: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const addTask = async (title: string) => {
    await axios.post(API_URL, { title, completed: false });
    fetchTasks();
  };

  const toggleTask = async (task: Task) => {
    await axios.patch(`${API_URL}/${task.id}`, {
      completed: !task.completed,
    });
    fetchTasks();
  };

  const deleteTask = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const deleteCompleted = async () => {
    const completed = tasks.filter((t) => t.completed);
    await Promise.all(completed.map((t) => axios.delete(`${API_URL}/${t.id}`)));
    fetchTasks();
  };

  const deleteAll = async () => {
    await Promise.all(tasks.map((t) => axios.delete(`${API_URL}/${t.id}`)));
    fetchTasks();
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "active") return !task.completed;
    return true;
  });

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-center mb-4">Quản lý công việc</h1>

      <TodoInput onAdd={addTask} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <TodoList tasks={filteredTasks} onToggle={toggleTask} onDelete={deleteTask} />

      <div className="flex justify-between mt-4">
        <button
          onClick={deleteCompleted}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Xóa công việc hoàn thành
        </button>
        <button
          onClick={deleteAll}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Xóa tất cả công việc
        </button>
      </div>
    </div>
  );
};

export default TodoApp;
