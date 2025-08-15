import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [expandedIndex, setExpandedIndex] = useState(null);

  const addTask = () => {
    const t = title.trim();
    const d = description.trim();
    if (!t) return;
    setTasks((prev) => [...prev, { title: t, description: d }]);
    setTitle("");
    setDescription("");
  };

  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
    if (expandedIndex === index) setExpandedIndex(null);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-white p-4 sm:p-6 md:p-8">
      <div className="p-4 sm:p-6 rounded-lg shadow-lg border border-gray-200 w-full max-w-md sm:max-w-lg lg:max-w-2xl bg-white">
        
      
        <h1 className="text-center text-2xl sm:text-3xl lg:text-4xl font-bold text-green-600 mb-6 flex items-center justify-center gap-2">
          <span className="inline-flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 sm:h-7 sm:w-7 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5h6m-6 0a2 2 0 0 0-2 2v0a2 2 0 0 1-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9a2 2 0 0 1-2-2v0a2 2 0 0 0-2-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2"
              />
            </svg>
          </span>
          To-Do List
        </h1>

     
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="w-full px-3 sm:px-4 py-2 border border-green-500 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
          />
          <textarea
            placeholder="Task Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 border border-green-500 rounded focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base"
            rows={3}
          />
          <button
            onClick={addTask}
            className="w-full py-2 bg-green-600 text-white font-semibold rounded hover:bg-green-700 transition flex items-center justify-center gap-2 text-sm sm:text-base"
            aria-label="Add task"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 sm:h-5 sm:w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v8m-4-4h8M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
              />
            </svg>
            Add Task
          </button>
        </div>

        <ul className="mt-6 space-y-3">
          {tasks.length ? (
            tasks.map((task, index) => {
              const isOpen = expandedIndex === index;
              return (
                <li
                  key={index}
                  className="p-3 sm:p-4 border border-yellow-400 rounded bg-yellow-100"
                >
                  <div
                    className="flex justify-between items-center cursor-pointer select-none"
                    onClick={() => setExpandedIndex(isOpen ? null : index)}
                  >
                    <div className="flex items-center gap-2">
                      {isOpen ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 sm:h-5 sm:w-5 text-green-700"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m19 15-7-7-7 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 sm:h-5 sm:w-5 text-green-700"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m19 9-7 7-7-7"
                          />
                        </svg>
                      )}
                      <span className="font-semibold text-green-700 text-sm sm:text-base">
                        {task.title}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(index);
                      }}
                      className="text-red-600 hover:text-red-700 font-medium flex items-center gap-1 text-xs sm:text-sm"
                      aria-label="Delete task"
                      title="Delete"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 sm:h-5 sm:w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 7h6m-8 2h10l-1 10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2L7 9zm3-4h4a1 1 0 0 1 1 1v1H9V6a1 1 0 0 1 1-1z"
                        />
                      </svg>
                      Delete
                    </button>
                  </div>

                  {isOpen && task.description && (
                    <p className="mt-2 text-gray-800 text-xs sm:text-sm">
                      {task.description}
                    </p>
                  )}
                </li>
              );
            })
          ) : (
            <p className="text-center text-gray-500 text-sm sm:text-base">
              No task yet.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
