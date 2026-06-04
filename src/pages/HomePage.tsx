import { useMemo, useState } from 'react';
import { CheckCircle2, ListTodo } from 'lucide-react';
import type { Filter, Todo } from '@/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: uid(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTodo = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      deleteTodo(id);
      return;
    }
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: trimmed } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center shadow-lg shadow-indigo-200">
              <ListTodo className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Todos</h1>
          </div>
          <p className="text-gray-500">Stay organized and get things done.</p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl shadow-indigo-100/50 border border-gray-100 overflow-hidden">
          <div className="p-5 border-b border-gray-100">
            <TodoInput onAdd={addTodo} />
          </div>

          {todos.length > 0 && (
            <div className="px-5 py-3 border-b border-gray-100 bg-gray-50/50">
              <FilterBar
                filter={filter}
                onFilterChange={setFilter}
                activeCount={activeCount}
                completedCount={completedCount}
                onClearCompleted={clearCompleted}
              />
            </div>
          )}

          <ul className="divide-y divide-gray-100">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
              />
            ))}
          </ul>

          {todos.length === 0 && (
            <div className="py-16 text-center">
              <CheckCircle2 className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 font-medium">No todos yet</p>
              <p className="text-gray-400 text-sm mt-1">Add your first task above to get started.</p>
            </div>
          )}

          {todos.length > 0 && filtered.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-gray-400">No {filter} todos.</p>
            </div>
          )}
        </div>

        <footer className="mt-6 text-center text-xs text-gray-400">
          Your todos are saved locally in your browser.
        </footer>
      </div>
    </div>
  );
}
