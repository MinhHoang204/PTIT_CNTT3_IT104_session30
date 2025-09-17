import { useState } from "react";

interface Props {
  onAdd: (title: string) => void;
}

const TodoInput: React.FC<Props> = ({ onAdd }) => {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        placeholder="Nhập tên công việc"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="flex-1 border rounded-l-lg px-3 py-2 outline-none"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-600 text-white px-4 rounded-r-lg"
      >
        Thêm công việc
      </button>
    </div>
  );
};

export default TodoInput;