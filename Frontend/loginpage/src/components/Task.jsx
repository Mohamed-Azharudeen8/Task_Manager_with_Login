import { useEffect, useState } from "react";
import "../styles/Task.css";

export default function Task() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [msg, setMsg] = useState("");

  const apiUrl = "http://localhost:3000";
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?._id;

  useEffect(() => {
    if (userId) fetchTasks();
  }, [userId]);

  // Fetch all tasks
async function fetchTasks() {
  try {
    const res = await fetch(`${apiUrl}/task/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch tasks");

    const data = await res.json();
    setTasks(data);
  } catch (err) {
    setMsg("Network error Unable to load tasks");
  }
}

//  Add new task
async function addTask() {
  if (!title || !description) {
    setMsg("Enter title and description");
    return;
  }

  try {
    const res = await fetch(`${apiUrl}/task`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, userId }),
    });

    if (!res.ok) throw new Error("Failed to add task");

    const newTask = await res.json();
    setTasks([newTask, ...tasks]);
    setTitle("");
    setDescription("");
    setMsg("Task Added !");
    setTimeout(() => setMsg(""), 2000);
  } catch (err) {
    setMsg("Network error - Unable to add task");
  }
}

//  Start editing a task (no need for try-catch here)
function startEdit(task) {
  setEditId(task._id);
  setEditTitle(task.title);
  setEditDescription(task.description);
}

//Update task
async function updateTask() {
  try {
    const res = await fetch(`${apiUrl}/task/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle, description: editDescription }),
    });

    if (!res.ok) throw new Error("Failed to update task");

    await fetchTasks();
    setEditId(null);
    setMsg("Updated !");
    setTimeout(() => setMsg(""), 2000);
  } catch (err) {
    console.error("Error updating task:", err);
    setMsg("Network error – Unable to update task");
  }
}

//Delete task
async function deleteTask(id) {
  try {
    const res = await fetch(`${apiUrl}/task/${id}`, { method: "DELETE" });

    if (!res.ok) throw new Error("Failed to delete task");

    setTasks(tasks.filter((t) => t._id !== id));
    setMsg("Task Deleted !");
    setTimeout(() => setMsg(""), 2000);
  } catch (err) {
    console.error("Error deleting task:", err);
    setMsg("Network error - Unable to delete task");
  }
}


  return (
    <div className="task-container">
      <h1>Task Manager</h1>

      <div className="task-input-box">
        <div className="input-box">
          <label>Title:</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Task title" />
        </div>

        <div className="input-box">
          <label>Description:</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
        </div>

        <button className="main-btn" onClick={addTask}>Add Task</button>
        {msg && <p className="msg">{msg}</p>}
      </div>

      <h3 className="task-list-title">Your Tasks</h3>

      <ul className="task-list">
        {tasks.map((task) => (
          <li className="task-item" key={task._id}>
            {editId === task._id ? (
              <div className="edit-fields">
                <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
                <input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
              </div>
            ) : (
              <div className="task-text">
                <strong>{task.title}</strong>
                <p>{task.description}</p>
              </div>
            )}

            <div className="task-actions">
              {editId === task._id ? (
                <>
                  <button className="update-btn" onClick={updateTask}>Update</button>
                  <button className="cancel-btn" onClick={() => setEditId(null)}>Cancel</button>
                </>
              ) : (
                <>
                <div className="task-actions">
                  <button className="edit-btn" onClick={() => startEdit(task)}>Edit</button>
                  <button className="delete-btn" onClick={() => deleteTask(task._id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
