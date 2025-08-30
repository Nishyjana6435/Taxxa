import React from "react";
import { useTodos } from "./TodoContext";

export default function FilterPanel() {
  const { filter, setFilter } = useTodos();
    console.log("Rendering filterpanel");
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
