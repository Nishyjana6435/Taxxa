import React from "react";
import { useTodoStore } from "./TodoStore";

export default function FilterPanel() {
  const filter = useTodoStore((state) => state.filter);
  const setFilter = useTodoStore((state) => state.setFilter);
 console.log("Rendering FilterPanel");
  return (
    <div>
      <button onClick={() => setFilter("All")} disabled={filter === "All"}>
        All
      </button>
      <button onClick={() => setFilter("Work")} disabled={filter === "Work"}>
        Work
      </button>
      <button onClick={() => setFilter("Personal")} disabled={filter === "Personal"}>
        Personal
      </button>
    </div>
  );
}
