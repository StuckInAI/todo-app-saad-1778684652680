import { useState } from 'react';
import { Check, Trash2, Edit3, X, CheckCircle } from 'lucide-react';
import styles from './TodoItem.module.css';
import type { Todo } from '@/types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <li className={styles.item}>
      <button
        className={`${styles.checkBtn} ${todo.completed ? styles.completed : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
      >
        {todo.completed ? <CheckCircle size={20} /> : <Check size={20} />}
      </button>

      {isEditing ? (
        <input
          className={styles.editInput}
          type="text"
          value={editText}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className={`${styles.text} ${todo.completed ? styles.completedText : ''}`}
          onDoubleClick={() => {
            setEditText(todo.text);
            setIsEditing(true);
          }}
        >
          {todo.text}
        </span>
      )}

      <div className={styles.actions}>
        {isEditing ? (
          <>
            <button className={styles.actionBtn} onClick={handleEdit} aria-label="Save">
              <Check size={18} />
            </button>
            <button className={styles.actionBtn} onClick={handleCancel} aria-label="Cancel">
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button className={styles.actionBtn} onClick={() => { setEditText(todo.text); setIsEditing(true); }} aria-label="Edit">
              <Edit3 size={18} />
            </button>
            <button className={styles.actionBtn} onClick={() => onDelete(todo.id)} aria-label="Delete">
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}
