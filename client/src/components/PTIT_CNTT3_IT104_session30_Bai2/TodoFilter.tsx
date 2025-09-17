interface Props {
  filter: string;
  setFilter: (filter: string) => void;
}

const TodoFilter: React.FC<Props> = ({ filter, setFilter }) => {
  return (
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
  );
};

export default TodoFilter;