import React, { useState, useEffect } from "react";
import "./App.css";

function Todo() {
  const [task, setTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task,
      priority,
      completed: false,
      createdAt: new Date().toLocaleDateString(),
    };

    setTasks([...tasks, newTask]);
    setTask("");
    setPriority("Medium");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const clearAllTasks = () => {
    if (window.confirm("Delete all tasks?")) {
      setTasks([]);
    }
  };

  const filteredTasks = tasks.filter((item) => {
    const matchesSearch = item.text
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All"
        ? true
        : filter === "Completed"
        ? item.completed
        : !item.completed;

    return matchesSearch && matchesFilter;
  });

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const progress =
    tasks.length > 0
      ? (completedTasks / tasks.length) * 100
      : 0;

  return (
    <div className="todo-container">
      <div className="todo-card">
        <h1>TaskFlow Dashboard</h1>
<p className="subtitle">
  Organize, prioritize, and track your daily productivity.
</p>

        <div className="stats">
          <p>Total Tasks: {tasks.length}</p>
          <p>Completed: {completedTasks}</p>
        </div>

        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <div className="input-section">
          <input
            type="text"
            placeholder="Enter a task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                addTask();
              }
            }}
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button onClick={addTask}>Add</button>
        </div>

        <div className="controls">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Completed</option>
            <option>Pending</option>
          </select>

          <button
            className="clear-btn"
            onClick={clearAllTasks}
          >
            Clear All
          </button>
        </div>

        <ul className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((item) => (
              <li key={item.id}>
                <div className="task-info">
                  <span
                    className={
                      item.completed ? "completed" : ""
                    }
                    onClick={() =>
                      toggleComplete(item.id)
                    }
                  >
                    {item.text}
                  </span>

                  <small>
                    Priority: {item.priority} | Added:
                    {item.createdAt}
                  </small>
                </div>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(item.id)
                  }
                >
                  Delete
                </button>
              </li>
            ))
          ) : (
            <p>No tasks found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default Todo