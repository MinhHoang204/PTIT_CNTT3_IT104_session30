import { FaTrash, FaEdit } from "react-icons/fa";
import { Task } from "../../apis/types";

interface Props {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  return (
    <li className="flex items-center justify-between border rounded p-2">
      <div className="flex items-center space-x-2">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task)}
        />
        <span
          className={`${task.completed ? "line-through text-gray-500" : ""}`}
        >
          {task.title}
        </span>
      </div>
      <div className="flex space-x-2">
        <button className="text-yellow-500">
          <FaEdit />
        </button>
        <button onClick={() => onDelete(task.id)} className="text-red-500">
          <FaTrash />
        </button>
      </div>
    </li>
  );
};

export default TodoItem;