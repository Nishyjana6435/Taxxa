import React from "react";
import { TodoProvider } from "./TodoContext";
import FilterPanel from "./FilterPanel";
import TodoList from "./TodoItem";
import CompletedCounter from "./CompletedCounter";

export default function App() {
  return (
    <TodoProvider>
      <h1>Context API Todo App (1000 items)</h1>
      <FilterPanel />
      <CompletedCounter />
      <TodoList />
    </TodoProvider>
  );
}
