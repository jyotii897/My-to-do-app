import React, { useState } from 'react';

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [editID, setEditID] = useState(null);
  const [editText, setEditText] = useState('');

  // Add a new task
  function addTask() {
    if (newTaskText.trim() === '') return;
    const newTask = {
      id: Date.now(),
      text: newTaskText.trim(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setNewTaskText('');
  }

  // Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  // Toggle task completion
  function toggleComplete(id) {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  // Begin editing a task
  function startEdit(id, currentText) {
    setEditID(id);
    setEditText(currentText);
  }

  // Save editing changes
  function saveEdit(id) {
    if (editText.trim() === '') return;
    setTasks(tasks.map(task => task.id === id ? { ...task, text: editText.trim() } : task));
    setEditID(null);
    setEditText('');
  }

  // Cancel editing mode
  function cancelEdit() {
    setEditID(null);
    setEditText('');
  }

  return (
    <div style={{ maxWidth: 400, margin: '2rem auto', padding: 20, backgroundColor: '#fff', borderRadius: 8, boxShadow: '0 0 20px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center' }}>Todo List</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        <input
          style={{ flex: 1, padding: 8, fontSize: 16, borderRadius: 4, border: '1px solid #ccc' }}
          type="text"
          placeholder="Add a new task"
          value={newTaskText}
          onChange={e => setNewTaskText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') addTask(); }}
        />
        <button
          style={{ backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '0 1rem', borderRadius: 4, cursor: 'pointer' }}
          onClick={addTask}
        >Add Todo</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#666' }}>No tasks yet.</p>}
        {tasks.map(task => (
          <li key={task.id} style={{ display: 'flex', alignItems: 'center', marginBottom: 12, gap: 8 }}>
            <input type="checkbox" checked={task.completed} onChange={() => toggleComplete(task.id)} />
            {editID === task.id ? (
              <>
                <input
                  style={{ flex: 1, padding: 6 }}
                  type="text"
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)} style={{ marginLeft: 4 }}>Save</button>
                <button onClick={cancelEdit} style={{ marginLeft: 4 }}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ flex: 1, textDecoration: task.completed ? 'line-through' : 'none' }}>{task.text}</span>
                <button onClick={() => startEdit(task.id, task.text)}>Edit</button>
                <button onClick={() => deleteTask(task.id)} style={{ marginLeft: 4 }}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
