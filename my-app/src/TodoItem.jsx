import React, { useState } from "react";


function TodoItem({ todo, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedTodo, setUpdatedTodo] = useState({ ...todo });

  const handleSave = () => {
    editTodo(todo.id, updatedTodo);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input
            type="text"
            value={updatedTodo.title}
            onChange={(e) =>
              setUpdatedTodo({ ...updatedTodo, title: e.target.value })
            }
          />
          <textarea
            value={updatedTodo.description}
            onChange={(e) =>
              setUpdatedTodo({ ...updatedTodo, description: e.target.value })
            }
          />
          <button onClick={handleSave}>Зберегти</button>
        </>
      ) : (
        <>
          <h3>{todo.title}</h3>
          <p>{todo.date}</p>
          <p>{todo.description}</p>
          <p>Теги: {todo.tags.join(", ")}</p>
          <p>Пріоритет: {todo.priority}</p>
          <p>Проєкт: {todo.project || "—"}</p>
          <button onClick={() => setIsEditing(true)}>Редагувати</button>
          <button onClick={() => deleteTodo(todo.id)}>Видалити</button>
        </>
      )}
    </div>
  );
}

export default TodoItem;
