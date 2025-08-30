import React from "react";
import { useTodoStore } from "./TodoStore";

export default function TodoList() {
  console.log("Rendering TodoList");
  const todos = useTodoStore((state) => state.filteredTodos());
  const toggleTodo = useTodoStore((state) => state.toggleTodo);

  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
            />
            {todo.title} ({todo.category})
          </label>
        </div>
      ))}
    </div>
  );
}
