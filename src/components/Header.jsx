function Header({ total, completed, darkMode, toggleDarkMode }) {
  return (
    <div className="header">
      <h1>📝 To Do List</h1>

      <div className="stats">
        <span>Total: {total}</span>
        <span>Completed: {completed}</span>
        <span>Remaining: {total - completed}</span>
      </div>

      <button className="dark-btn" onClick={toggleDarkMode}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </div>
  );
}

export default Header;