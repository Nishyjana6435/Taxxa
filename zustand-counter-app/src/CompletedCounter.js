import React from "react";
import { useTodoStore } from "./TodoStore";

export default function CompletedCounter() {
  const completedCount = useTodoStore((state) => state.completedCount());
  console.log("Rendering CompletedCounter");
  return <h3>✅ Completed: {completedCount}</h3>;
}
