import TodoItem from "./TodoItem";

function TodoList({
  todos,
  toggleComplete,
  deleteTodo,
  editTodo,
}) {
  if (todos.length === 0) {
    return <p className="empty">No tasks found.</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;