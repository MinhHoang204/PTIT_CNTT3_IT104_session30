import { Todo } from "../../apis/types";
import { useState } from "react";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number, completed: boolean) => void;
}

const TodoItem = ({ todo, onToggle }: TodoItemProps) => {
  const [checked, setChecked] = useState(todo.completed);

  const handleChange = () => {
    const newStatus = !checked;
    setChecked(newStatus);
    onToggle(todo.id, newStatus);
  };

  return (
    <div className="flex items-center justify-between p-3 border rounded mb-2">
      <label className="flex items-center gap-2 w-full cursor-pointer">
        <input
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          className="h-5 w-5"
        />
        <span className={checked ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </label>
    </div>
  );
};

export default TodoItem;