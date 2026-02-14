import { create } from "zustand";

export const useStore = create((set) => ({
    count: 1,
    todos: [],
    inc: () => set((state) => ({ count: state.count + 1 })),
    dec: () => set((state) => ({
        count: state.count - 1
    })),
    incn: (n) => set((state) => ({
        count: state.count + n
    })),
    addTodo: (newTodo) => set((state) => ({ todos: [...state.todos, newTodo] }))
}));