import { create } from "zustand";

export const useTodoStore = create((set, get) => ({
  todos: Array.from({ length: 1000 }, (_, i) => ({
    id: i + 1,
    title: `Task ${i + 1}`,
    category: i % 2 === 0 ? "Work" : "Personal",
    completed: false,
  })),
  filter: "All",

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ),
    })),

  setFilter: (filter) => set({ filter }),

  filteredTodos: () => {
    const { todos, filter } = get();
    return filter === "All" ? todos : todos.filter((t) => t.category === filter);
  },

  completedCount: () => {
    return get().todos.filter((t) => t.completed).length;
  },
}));
