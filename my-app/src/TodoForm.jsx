import React, { useState } from "react";


function TodoForm({ addTodo, projects }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [priority, setPriority] = useState("Low");
  const [project, setProject] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    addTodo({
      title,
      date,
      description,
      tags: tags.split(",").map((t) => t.trim()),
      priority,
      project,
    });

    setTitle("");
    setDate("");
    setDescription("");
    setTags("");
    setPriority("Low");
    setProject("");
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Назва справи"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="datetime-local"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <textarea
        placeholder="Опис"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Теги (через кому)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="Low">Низький</option>
        <option value="Medium">Середній</option>
        <option value="High">Високий</option>
      </select>
      <select value={project} onChange={(e) => setProject(e.target.value)}>
        <option value="">Без проекту</option>
        {projects.map((p) => (
          <option key={p.id} value={p.name}>
            {p.name}
          </option>
        ))}
      </select>
      <button type="submit">Додати</button>
    </form>
  );
}

export default TodoForm;
