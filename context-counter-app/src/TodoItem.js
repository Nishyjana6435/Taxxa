import React from "react";
import { useTodos } from "./TodoContext";

export default function TodoList() {
  const { filteredTodos, toggleTodo } = useTodos();
    console.log("Rendering TodoItem");
  return (
    <div>
      {filteredTodos.map((todo) => (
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
