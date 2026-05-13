import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import { useTodos } from '@/hooks/useTodos';
import styles from './App.module.css';

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo } = useTodos();

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
}
