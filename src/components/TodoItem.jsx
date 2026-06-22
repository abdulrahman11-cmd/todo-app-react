function TodoItem({
  todo,
  toggleComplete,
  deleteTodo,
  editTodo,
}) {
  const priorityClass =
    todo.priority === "High"
      ? "high"
      : todo.priority === "Medium"
      ? "medium"
      : "low";

  return (
    <li className={todo.completed ? "completed" : ""}>
      <div className="todo-content">
        <h3 onClick={() => toggleComplete(todo.id)}>
          {todo.text}
        </h3>

        <div className={`priority ${priorityClass}`}>
          {todo.priority}
        </div>

        <small>
          📅 {todo.createdAt}
        </small>
      </div>

      <div className="buttons">
        <button
          type="button"
          onClick={() => editTodo(todo.id)}
        >
          ✏️
        </button>

        <button
          type="button"
          onClick={() => deleteTodo(todo.id)}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;