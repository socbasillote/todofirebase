import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, editTodo, deleteTodo } from '../../features/todos/todosSlice';

export default function TodoItem({ todo }) {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleToggle = () => dispatch(toggleTodo(todo.id));
  const handleDelete = () => dispatch(deleteTodo(todo.id));
  const handleEdit = () => {
    if (!text.trim()) return;
    dispatch(editTodo({ id: todo.id, text: text.trim() }));
    setIsEditing(false);
  };

  return (
    <div className="flex items-center justify-between mb-2 p-2 border rounded">
      {isEditing ? (
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-1 rounded flex-1 mr-2"
        />
      ) : (
        <span
          onClick={handleToggle}
          className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-400' : ''}`}
        >
          {todo.text}
        </span>
      )}

      {isEditing ? (
        <button onClick={handleEdit} className="text-green-500 mr-2">Save</button>
      ) : (
        <button onClick={() => setIsEditing(true)} className="text-yellow-500 mr-2">Edit</button>
      )}

      <button onClick={handleDelete} className="text-red-500">Delete</button>
    </div>
  );
}
