
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");

  // Load tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState("all");

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  function addTask() {
    if (task.trim() === "") {
      return;
    }

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  // Complete or uncomplete task
  function toggleTask(id) {
    setTasks(
      tasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Delete task
  function deleteTask(id) {
    setTasks(tasks.filter((item) => item.id !== id));
  }

  // Task counts
  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingTasks = tasks.length - completedTasks;

  // Filter tasks
  const filteredTasks = tasks.filter((item) => {
    if (filter === "completed") {
      return item.completed;
    }

    if (filter === "pending") {
      return !item.completed;
    }

    return true;
  });

  return (
    <div className="app">
      <div className="todo-container">
        <h1>My To-Do List</h1>

        <p>Organize your daily tasks</p>

        {/* Input section */}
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

          <button onClick={addTask}>Add</button>
        </div>

        {/* Task summary */}
        <div className="task-summary">
          <h3>Total: {tasks.length}</h3>
          <h3>Completed: {completedTasks}</h3>
          <h3>Pending: {pendingTasks}</h3>
        </div>

        {/* Filter buttons */}
        <div className="filter-section">
          <button onClick={() => setFilter("all")}>
            All
          </button>

          <button onClick={() => setFilter("pending")}>
            Pending
          </button>

          <button onClick={() => setFilter("completed")}>
            Completed
          </button>
        </div>

        {/* Task list */}
        <ul>
          {filteredTasks.map((item) => (
            <li key={item.id}>
              <span
                className={
                  item.completed ? "completed" : ""
                }
                onClick={() => toggleTask(item.id)}
              >
                {item.text}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteTask(item.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Empty message */}
        {filteredTasks.length === 0 && (
          <p className="empty-message">
            No tasks found!
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
