import React from "react";
import FilterPanel from "./FilterPanel";
import TodoList from "./TodoList";
import CompletedCounter from "./CompletedCounter.js";

export default function App() {
  return (
    <div>
      <h1>Zustand Todo App (1000 items)</h1>
      <FilterPanel />
      <CompletedCounter />
      <TodoList />
    </div>
  );
}
