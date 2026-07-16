import { useState } from "react";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([
    "Learn React",
    "Practice JavaScript",
    "Complete Assignment",
    "Read a Book",
  ]);
  const [search, setSearch] = useState("");

  const addTodo = () => {
    if (todo.trim() === "") return;

    setTodos([...todos, todo]);
    setTodo("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const filteredTodos = todos.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-amber-200 from-indigo-500 via-purple-500 to-pink-500 flex justify-center items-center p-5">
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-2">
          📝 Todo List
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Organize your daily tasks
        </p>

        {/* Add Todo */}
        <div className="flex gap-3 mb-5">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={addTodo}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-xl font-semibold transition duration-300"
          >
            Add
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <input
            type="text"
            placeholder="🔍 Search your task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-pink-500"
          />
        </div>

        {/* Todo Count */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-gray-700">
            Total Tasks
          </h2>

          <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-sm">
            {filteredTodos.length}
          </span>
        </div>

        {/* Todo List */}
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {filteredTodos.length > 0 ? (
            filteredTodos.map((item, index) => (
              <div
                key={index}
                className="bg-gray-100 rounded-xl p-4 flex justify-between items-center hover:shadow-lg transition duration-300"
              >
                <span className="font-medium text-gray-700">
                  {item}
                </span>

                <button
                  onClick={() => deleteTodo(index)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <div className="bg-gray-100 rounded-xl p-6 text-center">
              <h2 className="text-xl font-semibold text-gray-500">
                😔 No Todo Found
              </h2>
              <p className="text-gray-400 mt-2">
                Try another search or add a new task.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;