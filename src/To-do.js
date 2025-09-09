import React, { useState } from 'react';
import './App.css';  // Import the CSS file

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');

  function handleChange(e) {
    setInputValue(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if(inputValue.trim() === '') return;  // Avoid empty todos
    setTodos([...todos, { text: inputValue, completed: false }]);
    setInputValue('');
  }

  function toggleComplete(index) {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  }

  function handleDelete(index) {
    setTodos(todos.filter((_, i) => i !== index));
  }

  return (
    <div className="todo-container">
      <h1>Todo List</h1>
      <form onSubmit={handleSubmit}>
        <input
          type='text'
          value={inputValue}
          onChange={handleChange}
          placeholder="Add a new task"
        />
        <button type='submit'>Add Todo</button>
      </form>
      <ul>
        {todos.map((todo, idx) => (
          <li
            key={idx}
            className={todo.completed ? 'completed' : ''}
            onClick={() => toggleComplete(idx)}
            title="Click to toggle complete"
          >
            {todo.text}
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation(); // Prevent toggling on delete click
                handleDelete(idx);
              }}
              title="Delete task"
            >
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
