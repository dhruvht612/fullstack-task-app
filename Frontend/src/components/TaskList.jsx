// File: src/components/TaskList.jsx
import React from "react";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  if (!tasks.length) {
    return <p>No tasks available</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {tasks.map((task) => (
        <li
          key={task._id}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0.5rem 0",
            borderBottom: "1px solid #ccc",
          }}
        >
          <span
            onClick={() => toggleTask(task._id, !task.completed)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
              flex: 1,
            }}
          >
            {task.title}
          </span>
          <button
            onClick={() => deleteTask(task._id)}
            style={{ marginLeft: "1rem" }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}
