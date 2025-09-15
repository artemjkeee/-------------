import React, { useState } from "react";


function ProjectList({ addProject }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    addProject(name);
    setName("");
  };

  return (
    <div className="project-list">
      <h2>Проєкти</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Назва проєкту"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Додати проєкт</button>
      </form>
    </div>
  );
}

export default ProjectList;
