import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaTrash, FaEdit } from "react-icons/fa";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = "http://localhost:8080/tasks";
export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState<string>("");
    const [filter, setFilter] = useState<"all" | "completed" | "active">("all");

    useEffect(() => {
      fetchTasks();
    }, []);

    const fetchTasks = async () => {
      const res = await axios.get<Task[]>(API_URL);
      setTasks(res.data);
    };

    const addTask = async () => {
      if (!newTask.trim()) return;
      await axios.post(API_URL, {
        title: newTask,
        completed: false,
      });
      setNewTask("");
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
      const completedTasks = tasks.filter((t) => t.completed);
      await Promise.all(
        completedTasks.map((t) => axios.delete(`${API_URL}/${t.id}`))
      );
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

      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Nhập tên công việc"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="flex-1 border rounded-l-lg px-3 py-2 outline-none"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 rounded-r-lg"
        >
          Thêm công việc
        </button>
      </div>

      <div className="flex justify-center space-x-2 mb-4">
        <button
          className={`px-4 py-2 rounded ${
            filter === "all" ? "bg-blue-600 text-white" : "border"
          }`}
          onClick={() => setFilter("all")}
        >
          Tất cả
        </button>
        <button
          className={`px-4 py-2 rounded ${
            filter === "completed" ? "bg-blue-600 text-white" : "border"
          }`}
          onClick={() => setFilter("completed")}
        >
          Hoàn thành
        </button>
        <button
          className={`px-4 py-2 rounded ${
            filter === "active" ? "bg-blue-600 text-white" : "border"
          }`}
          onClick={() => setFilter("active")}
        >
          Đang thực hiện
        </button>
      </div>

      <ul className="space-y-2">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between border rounded p-2"
          >
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />
              <span
                className={`${
                  task.completed ? "line-through text-gray-500" : ""
                }`}
              >
                {task.title}
              </span>
            </div>
            <div className="flex space-x-2">
              <button className="text-yellow-500">
                <FaEdit />
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500"
              >
                <FaTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>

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
  )
}
