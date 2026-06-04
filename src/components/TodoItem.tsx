import { useEffect, useRef, useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const startEdit = () => {
    setDraft(todo.text);
    setEditing(true);
  };

  const commitEdit = () => {
    onUpdate(todo.id, draft);
    setEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') cancelEdit();
  };

  return (
    <li className="group flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition">
      <button
        onClick={() => onToggle(todo.id)}
        className={clsx(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition',
          todo.completed
            ? 'bg-brand border-brand'
            : 'border-gray-300 hover:border-brand'
        )}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={commitEdit}
          className="flex-1 px-2 py-1 bg-white border border-brand rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand/30"
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          className={clsx(
            'flex-1 text-gray-900 cursor-pointer select-none',
            todo.completed && 'line-through text-gray-400'
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
        {editing ? (
          <>
            <button
              onMouseDown={(e: React.MouseEvent) => e.preventDefault()}
              onClick={commitEdit}
              className="p-1.5 text-green-600 hover:bg-green-50 rounded-md transition"
              aria-label="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onMouseDown={(e: React.MouseEvent) => e.preventDefault()}
              onClick={cancelEdit}
              className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition"
              aria-label="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={startEdit}
              className="p-1.5 text-gray-500 hover:text-brand hover:bg-indigo-50 rounded-md transition"
              aria-label="Edit"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-md transition"
              aria-label="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
