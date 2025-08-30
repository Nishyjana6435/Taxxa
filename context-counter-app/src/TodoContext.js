import React, { createContext, useContext, useState } from "react";

const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  console.log("Rendering todo context");
  const [todos, setTodos] = useState(
    Array.from({ length: 1000 }, (_, i) => ({
      id: i + 1,
      title: `Task ${i + 1}`,
      category: i % 2 === 0 ? "Work" : "Personal",
      completed: false,
    }))
  );

  const [filter, setFilter] = useState("All");

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const filteredTodos =
    filter === "All" ? todos : todos.filter((t) => t.category === filter);

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <TodoContext.Provider
      value={{ todos, filteredTodos, filter, setFilter, toggleTodo, completedCount }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export const useTodos = () => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodos must be used inside <TodoProvider>");
  return ctx;
};
