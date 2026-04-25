"use client";

import { useState } from "react";

// ── Types ──────────────────────────────────────────────────
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// ── Quote ──────────────────────────────────────────────────
const QUOTE = `"Doing what you love is the cornerstone of having abundance in your life." - Wayne Dyer`;

// ── Main Component ─────────────────────────────────────────
export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Complete the project documentation", completed: true },
    { id: 2, text: "Review pull requests from teammates", completed: false },
    { id: 3, text: "Fix login page responsive bug", completed: true },
    { id: 4, text: "Write unit tests for the API", completed: false },
    { id: 5, text: "Deploy the app to Vercel", completed: false },
  ]);
  const [input, setInput] = useState<string>("");

  const remaining = todos.filter((t) => !t.completed).length;

  // Add new task
  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos([...todos, { id: Date.now(), text: trimmed, completed: false }]);
    setInput("");
  };

  // Enter key to add
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleAdd();
  };

  // Toggle complete
  const handleToggle = (id: number) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Delete task
  const handleDelete = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-2xl px-10 py-10">
        {/* Quote */}
        <p className="text-gray-500 italic text-sm leading-relaxed mb-6">
          {QUOTE}
        </p>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          The To Do List:
        </h1>

        {/* Input */}
        <div className="flex items-center gap-3 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add new task"
            className="flex-1 border-b border-gray-300 pb-2 text-gray-700 placeholder-gray-400 text-base focus:outline-none focus:border-gray-600 bg-transparent"
          />
          <button
            onClick={handleAdd}
            className="w-12 h-12 bg-gray-900 hover:bg-gray-700 text-white rounded-xl flex items-center justify-center text-2xl font-light transition-colors flex-shrink-0"
            aria-label="Add task"
          >
            +
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-3 mb-6">
          {todos.length === 0 && (
            <p className="text-center text-gray-400 text-sm py-6">
              No tasks yet. Add one above!
            </p>
          )}
          {todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-4 border border-gray-200 rounded-2xl px-4 py-3.5 hover:bg-gray-50 transition-colors"
            >
              {/* Checkbox */}
              <button
                onClick={() => handleToggle(todo.id)}
                className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                  todo.completed
                    ? "bg-gray-900 border-gray-900"
                    : "border-gray-300 hover:border-gray-500"
                }`}
                aria-label={
                  todo.completed ? "Mark incomplete" : "Mark complete"
                }
              >
                {todo.completed && (
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>

              {/* Task Text */}
              <span
                className={`flex-1 text-base transition-colors ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.text}
              </span>

              {/* Delete */}
              <button
                onClick={() => handleDelete(todo.id)}
                className="text-gray-400 hover:text-gray-700 transition-colors flex-shrink-0"
                aria-label="Delete task"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Remaining count */}
        {todos.length > 0 && (
          <p className="text-sm font-bold text-gray-800">
            Your remaining todos : {remaining}
          </p>
        )}
      </div>
    </div>
  );
}
