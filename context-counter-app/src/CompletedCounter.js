import React from "react";
import { useTodos } from "./TodoContext";

export default function CompletedCounter() {
  const { completedCount } = useTodos();
  console.log("Rendering CompletedCounter");
  return <h3>✅ Completed: {completedCount}</h3>;
}
